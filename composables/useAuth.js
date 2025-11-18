/**
 * Authentication Composable
 * 
 * Handles Google OAuth authentication flow and session management
 * Provides methods for sign in, sign out, and session checking
 * 
 * @returns {Object} Auth methods and reactive state
 */

import { ref, computed } from 'vue'
import { useRouter, useRuntimeConfig } from '#imports'
import { useSupabase } from './useSupabase'

// Shared state across all instances (singleton pattern)
// This ensures all components use the same user reference
const user = ref(null)
const session = ref(null)
const loading = ref(false)
const error = ref(null)

export function useAuth() {
  const { client, getCurrentUser, getCurrentSession, signOut: supabaseSignOut } = useSupabase()
  const router = useRouter()
  const config = useRuntimeConfig()

  // Computed
  const isAuthenticated = computed(() => !!user.value)
  const userEmail = computed(() => user.value?.email || null)

  /**
   * Sign in with Google OAuth
   * Redirects to Google authentication page
   * 
   * @returns {Promise<void>}
   */
  const signInWithGoogle = async () => {
    try {
      loading.value = true
      error.value = null

      const redirectUrl = `${config.public.appUrl}/auth/callback`

      console.log('🔐 Initiating Google sign-in...')
      console.log('Redirect URL:', redirectUrl)

      const { data, error: authError } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'select_account'
          }
        }
      })

      if (authError) {
        console.error('❌ Google sign-in error:', authError)
        error.value = authError.message
        throw authError
      }

      console.log('✅ Redirecting to Google...')
      
    } catch (err) {
      console.error('❌ Sign-in failed:', err)
      error.value = err.message || 'Failed to sign in with Google'
    } finally {
      loading.value = false
    }
  }

  /**
   * Sign out current user
   * Clears session and redirects to home
   * 
   * @returns {Promise<void>}
   */
  const signOut = async () => {
    try {
      loading.value = true
      error.value = null

      await supabaseSignOut()
      
      user.value = null
      session.value = null

      console.log('✅ Signed out successfully')
      
      // Redirect to home page
      router.push('/')
      
    } catch (err) {
      console.error('❌ Sign-out failed:', err)
      error.value = err.message || 'Failed to sign out'
    } finally {
      loading.value = false
    }
  }

  /**
   * Initialize authentication state
   * Checks for existing session and sets up auth listener
   * 
   * @returns {Promise<void>}
   */
  const initAuth = async () => {
    try {
      loading.value = true

      // Get current session
      const currentSession = await getCurrentSession()
      const currentUser = await getCurrentUser()

      if (currentSession && currentUser) {
        session.value = currentSession
        user.value = currentUser
        console.log('✅ Auth initialized - User logged in:', currentUser.email)
      } else {
        console.log('ℹ️ Auth initialized - No active session')
      }

      // Set up auth state change listener
      client.auth.onAuthStateChange(async (event, newSession) => {
        console.log('🔄 Auth state changed:', event)
        
        session.value = newSession
        user.value = newSession?.user || null

        if (event === 'SIGNED_IN') {
          console.log('✅ User signed in:', newSession?.user?.email)
        } else if (event === 'SIGNED_OUT') {
          console.log('👋 User signed out')
          user.value = null
          session.value = null
        } else if (event === 'TOKEN_REFRESHED') {
          console.log('🔄 Token refreshed')
        }
      })

    } catch (err) {
      console.error('❌ Auth initialization failed:', err)
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  /**
   * Check if user is authenticated
   * Refreshes session if needed
   * 
   * @returns {Promise<boolean>}
   */
  const checkAuth = async () => {
    try {
      const currentSession = await getCurrentSession()
      const currentUser = await getCurrentUser()

      if (currentSession && currentUser) {
        session.value = currentSession
        user.value = currentUser
        return true
      }

      return false
    } catch (err) {
      console.error('❌ Auth check failed:', err)
      return false
    }
  }

  /**
   * Require authentication
   * Redirects to home if not authenticated
   * 
   * @param {string} redirectPath - Path to redirect after sign-in
   * @returns {Promise<boolean>}
   */
  const requireAuth = async (redirectPath = '/admissions/apply') => {
    const isAuth = await checkAuth()
    
    if (!isAuth) {
      console.log('⚠️ Authentication required - Redirecting to home')
      // Store intended destination
      if (process.client) {
        localStorage.setItem('auth_redirect', redirectPath)
      }
      router.push('/')
      return false
    }

    return true
  }

  /**
   * Get stored redirect path and clear it
   * @returns {string|null}
   */
  const getAuthRedirect = () => {
    if (process.client) {
      const redirect = localStorage.getItem('auth_redirect')
      localStorage.removeItem('auth_redirect')
      return redirect
    }
    return null
  }

  return {
    // State
    user,
    session,
    loading,
    error,
    
    // Computed
    isAuthenticated,
    userEmail,
    
    // Methods
    signInWithGoogle,
    signOut,
    initAuth,
    checkAuth,
    requireAuth,
    getAuthRedirect
  }
}
