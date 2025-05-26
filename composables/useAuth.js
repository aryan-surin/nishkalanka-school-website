import { ref, onMounted } from 'vue'
import { useSupabase } from './useSupabase'
import { useEmailStore } from './useEmailStore'

export function useAuth() {
  const user = ref(null)
  const loading = ref(true)
  const error = ref(null)
  const isInitialized = ref(false)
  
  // Get Supabase client from existing composable
  const { supabase } = useSupabase()
  const { clearEmail } = useEmailStore()
  
  // Check if user is already logged in
  const checkUser = async () => {
    try {
      loading.value = true
      const { data, error: sessionError } = await supabase.auth.getSession()
      
      if (sessionError) throw sessionError
      
      if (data.session) {
        // Get user data
        const { data: userData, error: userError } = await supabase.auth.getUser()
        if (userError) throw userError
        
        user.value = userData.user
        console.log('User authenticated:', user.value.email)
      } else {
        user.value = null
        console.log('No authenticated user found')
      }
      
      return user.value
    } catch (err) {
      console.error('Error checking authentication status:', err)
      error.value = 'Failed to check authentication status'
      return null
    } finally {
      loading.value = false
      isInitialized.value = true
    }
  }
  
  // Login with Google
  const loginWithGoogle = async () => {
    try {
      loading.value = true
      error.value = null
      
      // Save current path for redirect after auth
      const redirectPath = window.location.pathname
      localStorage.setItem('authRedirectPath', redirectPath)
      console.log('Starting Google auth flow, saved redirect path:', redirectPath)
      
      // Configure redirect URL with origin
      const redirectUrl = `${window.location.origin}/auth/callback`
      
      // Start OAuth flow
      const { data, error: authError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          scopes: 'email profile',
          queryParams: {
            prompt: 'select_account', // Forces account selection
            access_type: 'offline'    // Request a refresh token
          }
        }
      })
      
      if (authError) throw authError
      return data
    } catch (err) {
      console.error('Error signing in with Google:', err)
      error.value = err.message || 'Failed to sign in with Google'
      throw err
    } finally {
      loading.value = false
    }
  }
  
  // Sign out
  const logout = async () => {
    try {
      loading.value = true
      const { error: signOutError } = await supabase.auth.signOut({
        scope: 'global' // Sign out from all tabs/devices
      })
      
      if (signOutError) throw signOutError
      // Clear global email on logout
      clearEmail()
      user.value = null
      console.log('User signed out successfully')
    } catch (err) {
      console.error('Error signing out:', err)
      error.value = 'Failed to sign out'
    } finally {
      loading.value = false
    }
  }
  
  // Check if user has a draft application and get email
  const checkForDraft = async (email) => {
    if (!email) {
      console.warn('checkForDraft called with no email address')
      return null
    }
    
    console.log('🔍 Checking for draft application for email:', email)
    
    try {
      const { data, error } = await supabase
        .from('admissions')
        .select('id, email, form_data, is_submitted')
        .eq('email', email)
        .single()
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error checking for draft:', error)
        return null
      }
      
      // Log the found email for debugging
      if (data) {
        console.log('Found draft with email:', data.email || data.form_data?.email)
        
        // Return primary email from the data
        return {
          ...data,
          primaryEmail: data.email || data.form_data?.email || email
        }
      }
      
      console.log('No draft found for email:', email)
      return null
    } catch (err) {
      console.error('Failed to check for draft application:', err)
      return null
    }
  }

  // New function to explicitly log the current user information
  const logCurrentUser = () => {
    if (user.value) {
      console.log('==== CURRENT AUTHENTICATED USER DETAILS ====')
      console.log('🔹 User ID:', user.value.id)
      console.log('📧 Email:', user.value.email)
      console.log('🔐 Auth Provider:', user.value.app_metadata?.provider || 'unknown')
      console.log('👤 Name:', user.value.user_metadata?.full_name || 'unknown')
      console.log('🕒 Last Sign In:', user.value.last_sign_in_at ? new Date(user.value.last_sign_in_at).toLocaleString() : 'unknown')
      console.log('=============================================')
      return user.value.email
    } else {
      console.log('❌ No user is currently authenticated')
      return null
    }
  }

  // Enhanced session persistence check
  const ensureSessionPersistence = async () => {
    try {
      const { data } = await supabase.auth.getSession()
      
      if (data?.session) {
        console.log('🔒 Session persistence check: Valid session found')
        console.log('🔑 Session expires at:', new Date(data.session.expires_at * 1000).toLocaleString())
        
        // Force store the session in localStorage as a backup method
        try {
          const sessionString = JSON.stringify({
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
            user: data.session.user
          })
          localStorage.setItem('supabase.auth.token', sessionString)
          console.log('✅ Session manually stored in localStorage')
        } catch (e) {
          console.error('⚠️ Failed to manually store session:', e)
        }
        
        // Ensure user ref is set
        if (!user.value && data.session.user) {
          user.value = data.session.user
          console.log('👤 User state synchronized from session')
        }
        
        return true
      } else {
        console.warn('⚠️ No valid session found during persistence check')
        return false
      }
    } catch (err) {
      console.error('❌ Error in session persistence check:', err)
      return false
    }
  }

  // Listen for auth state changes with improved handling
  onMounted(() => {
    console.log('useAuth composable mounted, setting up auth listener')
    
    // Immediate session check
    ensureSessionPersistence()
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('📣 Auth state changed:', event, session ? 'Session exists' : 'No session')
        
        if (event === 'SIGNED_IN' && session) {
          const { data: { user: authUser } } = await supabase.auth.getUser()
          user.value = authUser
          console.log('👋 User signed in - Email:', authUser.email)
          logCurrentUser()
          
          // Ensure session persistence after sign in
          setTimeout(() => {
            ensureSessionPersistence()
          }, 500)
        } else if (event === 'TOKEN_REFRESHED' && session) {
          console.log('🔄 Session token refreshed')
          user.value = session.user
        } else if (event === 'SIGNED_OUT') {
          console.log('👋 User signed out')
          user.value = null
          
          // Clear any manually stored session data
          try {
            localStorage.removeItem('supabase.auth.token')
          } catch (e) {
            console.error('Failed to clear localStorage:', e)
          }
        }
      }
    )
    
    // Initial check with delay to ensure initialization
    setTimeout(() => {
      checkUser().then(currentUser => {
        if (currentUser) {
          console.log('Initial auth check - Found authenticated user:', currentUser.email)
        } else {
          console.log('Initial auth check - No authenticated user found')
          
          // Try to recover from localStorage if available
          try {
            const storedSession = localStorage.getItem('supabase.auth.token')
            if (storedSession) {
              console.log('Found stored session data, attempting recovery')
              const parsedSession = JSON.parse(storedSession)
              if (parsedSession?.user?.email) {
                console.log('Recovered user email from storage:', parsedSession.user.email)
                
                // Create a temporary user object with the recovered email
                user.value = {
                  email: parsedSession.user.email,
                  id: parsedSession.user.id || 'recovered',
                  user_metadata: parsedSession.user.user_metadata || {},
                  app_metadata: parsedSession.user.app_metadata || { provider: 'recovered' },
                  recovery_source: 'localStorage'
                }
                
                // Emit an event that can be listened for in the application
                const recoveredEvent = new CustomEvent('auth:user:recovered', { 
                  detail: { email: parsedSession.user.email } 
                })
                window.dispatchEvent(recoveredEvent)
                
                console.log('📩 User session partially recovered from localStorage - Email:', parsedSession.user.email)
                
                // Schedule a check for drafts associated with this email
                setTimeout(async () => {
                  const draft = await checkForDraft(parsedSession.user.email)
                  if (draft) {
                    console.log('Found draft application for recovered user:', draft.id)
                    // Emit an event that the form page can listen for
                    const draftEvent = new CustomEvent('auth:draft:found', { 
                      detail: { draftId: draft.id, email: parsedSession.user.email } 
                    })
                    window.dispatchEvent(draftEvent)
                  }
                }, 1000)
              }
            }
          } catch (e) {
            console.error('Error recovering session data:', e)
          }
        }
      })
    }, 500)
    
    // Cleanup subscription on unmount
    return () => {
      if (subscription) {
        console.log('Cleaning up auth subscription')
        subscription.unsubscribe()
      }
    }
  })
  
  return {
    user,
    loading,
    error,
    loginWithGoogle,
    logout,
    checkUser,
    checkForDraft,
    logCurrentUser,
    ensureSessionPersistence // Expose this new function
  }
}
