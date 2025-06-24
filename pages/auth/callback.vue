<template>
  <div class="flex items-center justify-center min-h-screen">
    <div class="text-center max-w-md px-4">
      <div v-if="!userEmailValue" class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      
      <!-- Success section with user info -->
      <div v-if="userEmailValue && !error" class="mb-4">
        <div class="w-16 h-16 bg-green-100 rounded-full mx-auto flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h2 class="text-xl font-medium text-gray-800 mt-4">Login Successful!</h2>
        <div class="mt-2 bg-blue-50 py-2 px-4 rounded-md inline-flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
          </svg>
          <span class="font-medium">{{ userEmailValue }}</span>
        </div>
      </div>
      
      <p class="mt-4 text-gray-600">{{ status }}</p>
      <p v-if="error" class="mt-4 text-red-500 text-sm">{{ error }}</p>
      
      <!-- Enhanced recovery options -->
      <div v-if="showRecoveryButton || error" class="mt-6 space-y-4">
        <p class="text-amber-600">{{ error ? 'Authentication error. Try manual redirect:' : 'It looks like automatic redirection isn\'t working.' }}</p>
        
        <button 
          @click="manualRedirect" 
          class="w-full px-4 py-3 bg-primary text-white rounded-md hover:bg-primary/90 font-medium"
        >
          Continue to Application
        </button>
        
        <div class="text-sm text-gray-500 mt-2">
          <p>If the button above doesn't work, try:</p>
          <ul class="list-disc pl-5 mt-2 text-left">
            <li>Clearing your browser cookies and trying again</li>
            <li>Using a different browser</li>
            <li>Going directly to <a href="/admissions/form" class="text-primary underline">the application page</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSupabase } from '~/composables/useSupabase'
import { useAuth } from '~/composables/useAuth'
import { useEmailStore } from '~/composables/useEmailStore'

const router = useRouter()
const error = ref(null)
const status = ref('Completing authentication...')
const showRecoveryButton = ref(false)
const userEmailValue = ref(null)

// Add timeout for recovery button - show it sooner
let recoveryTimer = null
let redirectAttempted = false

// Get auth composable and supabase client
const { checkForDraft } = useAuth()
const { supabase } = useSupabase()
const { setEmail, userEmail } = useEmailStore()

// Force navigation function that tries multiple methods
const forceNavigation = (url) => {
  console.log('Forcing navigation to:', url)
  
  // Add auth=success parameter to the URL if it doesn't already have parameters
  const hasParams = url.includes('?')
  const authParam = hasParams ? '&auth=success' : '?auth=success'
  const authUrl = url + authParam
  
  // Method 1: Direct window.location change (most reliable)
  window.location.href = authUrl
  
  // As a backup, also try router.push
  setTimeout(() => {
    try {
      router.push(authUrl)
    } catch (e) {
      console.error('Router push failed:', e)
    }
  }, 100)
}

const manualRedirect = async () => {
  try {
    status.value = 'Manually redirecting...'
    redirectAttempted = true

    // Check if user is admin
    const ADMIN_EMAILS = ['school.nishka@gmail.com', 'aryansurin21@gmail.com'];
    const isAdmin = userEmailValue.value && ADMIN_EMAILS.includes(userEmailValue.value);

    if (isAdmin) {
      // Admin user - redirect directly to admin panel
      console.log('Admin user detected. Redirecting to admin panel.');
      status.value = 'Admin access detected! Redirecting to admin panel...';
      forceNavigation('/admin');
      return;
    }
    
    // Non-admin user - continue with existing flow
    // Get redirect path or use default
    let redirectTo = localStorage.getItem('authRedirectPath') || '/admissions/form'
    try {
      // Clear from localStorage to avoid stale redirects
      localStorage.removeItem('authRedirectPath')
    } catch (e) {
      console.error('Failed to clear localStorage:', e)
    }
    
    // If we have user email, check for draft
    if (userEmailValue.value) {
      try {
        const draftData = await checkForDraft(userEmailValue.value)
        if (draftData) {
          // If draft exists, redirect to continue with the form ID
          redirectTo = `/admissions/form?draft=${draftData.id}`
          status.value = 'Draft found! Redirecting to continue your application...'
          console.log('Draft found, redirecting to:', redirectTo)
        }
      } catch (e) {
        console.error('Error checking for draft:', e)
      }
    }
    
    console.log('Manual redirect triggered to:', redirectTo)
    forceNavigation(redirectTo)
  } catch (err) {
    console.error('Manual redirect error:', err)
    // If all else fails, provide direct link feedback
    error.value = 'Unable to redirect automatically. Please click the direct link above.'
  }
}

// Add debugging info to console
const logAuthState = async (message) => {
  console.log(`Auth state check (${message}):`, 
    await supabase.auth.getSession().then(
      session => session?.data?.session ? 'Session exists' : 'No session'
    )
  )
}

onMounted(async () => {
  console.log('Auth callback page mounted - starting authentication process')
  
  // Show recovery button after just 5 seconds - since user is already stuck
  recoveryTimer = setTimeout(() => {
    showRecoveryButton.value = true
    status.value = 'Authentication is taking longer than expected...'
  }, 5000)
  
  try {
    // Debug - log initial state
    await logAuthState('initial')
    
    // Handle hash parameters from OAuth redirect
    if (window.location.hash) {
      status.value = 'Processing authentication response...'
      
      try {
        // Try to exchange the hash for a session
        const { error: hashError } = await supabase.auth.setSession({
          access_token: window.location.hash
        })
        
        if (hashError) {
          console.warn('Standard hash handling failed:', hashError.message)
          
          // Try direct token extraction as fallback
          const hashParams = new URLSearchParams(window.location.hash.substring(1))
          const accessToken = hashParams.get('access_token')
          const refreshToken = hashParams.get('refresh_token')
          
          if (accessToken && refreshToken) {
            console.log('Attempting to set session with extracted tokens')
            const { error: tokenError } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken
            })
            
            if (tokenError) {
              throw new Error(`Failed to set session with tokens: ${tokenError.message}`)
            }
          } else {
            throw new Error('Could not extract auth tokens from URL hash')
          }
        }
      } catch (e) {
        console.error('Error processing hash:', e)
        // Don't throw here, try to continue with verification
      }
    } else {
      console.log('No hash parameters found in URL, checking for existing session')
    }
    
    // Wait a bit to ensure any session changes are registered
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Check if we have a session
    status.value = 'Verifying your account...'
    const { data } = await supabase.auth.getSession()
    
    // Log detailed session info
    console.log('===== AUTH SESSION DATA =====')
    console.log('Session exists:', !!data?.session)
    console.log('Session expires:', data?.session?.expires_at ? new Date(data.session.expires_at * 1000).toLocaleString() : 'N/A')
    console.log('Session token type:', data?.session?.token_type || 'N/A')
    console.log('==============================')
    
    if (data?.session) {
      // Success - we have a session
      // Get and display user information
      const { data: userData } = await supabase.auth.getUser()
      
      // Log detailed user information
      console.log('===== AUTHENTICATED USER DETAILS =====')
      console.log('User ID:', userData?.user?.id || 'Not available')
      console.log('User Email:', userData?.user?.email || 'Not available')
      console.log('Auth Provider:', userData?.user?.app_metadata?.provider || 'Not available')
      console.log('User Name:', userData?.user?.user_metadata?.full_name || 'Not available')
      console.log('Created At:', userData?.user?.created_at ? new Date(userData.user.created_at).toLocaleString() : 'Not available')
      console.log('Last Sign In:', userData?.user?.last_sign_in_at ? new Date(userData.user.last_sign_in_at).toLocaleString() : 'Not available')
      console.log('User Metadata:', userData?.user?.user_metadata || {})
      console.log('=====================================')
      
      if (userData?.user?.email) {
        userEmailValue.value = userData.user.email
        // Store email globally
        setEmail(userData.user.email)
        console.log('✅ AUTHENTICATION SUCCESSFUL: User logged in as', userEmailValue.value)
        console.log('📧 Email stored globally:', userEmail.value)

        // Check if user is admin
        const ADMIN_EMAILS = ['school.nishka@gmail.com', 'aryansurin21@gmail.com'];
        const isAdmin = ADMIN_EMAILS.includes(userEmailValue.value);

        if (isAdmin && !redirectAttempted) {
          // Admin user - redirect directly to admin panel
          console.log('Admin user detected. Redirecting to admin panel.');
          status.value = 'Admin access detected! Redirecting to admin panel...';

          // Clear recovery timer
          clearTimeout(recoveryTimer);

          // Make the redirect attempt with a delay
          setTimeout(() => {
            redirectAttempted = true;
            forceNavigation('/admin');
          }, 1500);
          return;
        }
      }
      
      status.value = 'Authentication successful! Redirecting...'
      console.log('Authentication successful, preparing to redirect')
      
      // Clear recovery timer
      clearTimeout(recoveryTimer)
      
      // Check for draft form - Add this new code
      try {
        if (userEmailValue.value && !redirectAttempted) {
          const draftData = await checkForDraft(userEmailValue.value)
          
          // Get redirect path or use default
          let redirectTo = localStorage.getItem('authRedirectPath') || '/admissions/form'
          
          // If draft exists, modify redirect to include draft ID
          if (draftData) {
            redirectTo = `/admissions/form?draft=${draftData.id}`
            status.value = 'Draft found! Redirecting to continue your application...'
            console.log('Draft found, redirecting to:', redirectTo)
          } else {
            console.log('No draft found, redirecting to standard application form')
          }
          
          // Ensure we clear localStorage
          try {
            localStorage.removeItem('authRedirectPath')
          } catch (e) {
            console.error('Failed to clear localStorage:', e)
          }
          
          console.log('🚀 REDIRECTING TO:', redirectTo)
          
          // Make the redirect attempt with a delay to ensure message is displayed
          setTimeout(() => {
            redirectAttempted = true
            forceNavigation(redirectTo)
          }, 1500)
        }
      } catch (e) {
        console.error('Error in draft checking logic:', e)
        showRecoveryButton.value = true
      }
    } else {
      // No session found - show recovery options
      throw new Error('No valid session was established')
    }
  } catch (err) {
    console.error('Auth callback error:', err)
    error.value = err.message || 'Authentication failed. Please try again.'
    status.value = 'Authentication error'
    
    // Always show recovery button on error
    clearTimeout(recoveryTimer)
    showRecoveryButton.value = true
  }
})
</script>
