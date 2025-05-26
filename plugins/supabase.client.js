import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
let _supabaseClient = null

export default defineNuxtPlugin({
  name: 'supabase',
  enforce: 'pre',
  setup: () => {
    // Get runtime config
    const config = useRuntimeConfig()

    // Create client only once
    if (!_supabaseClient) {
      console.log('Initializing Supabase client')
      
      _supabaseClient = createClient(
        config.public.supabaseUrl,
        config.public.supabaseKey,
        {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            storageKey: 'supabase-auth',
            flowType: 'pkce' // Use PKCE flow for better security
          }
        }
      )
      
      // Set up auth state change listener
      _supabaseClient.auth.onAuthStateChange((event, session) => {
        console.log('Supabase auth state change:', event, session ? 'Has session' : 'No session')
        
        // Special handling for signed-in event outside of callback page
        if (event === 'SIGNED_IN' && window.location.pathname !== '/auth/callback') {
          console.log('Detected sign-in outside callback page')
          
          // Check if we should redirect
          const redirectTo = localStorage.getItem('authRedirectPath')
          if (redirectTo) {
            console.log('Redirecting to stored path:', redirectTo)
            
            // First clear the stored path
            localStorage.removeItem('authRedirectPath')
            
            // Use timeout for redirection to avoid race conditions
            setTimeout(() => {
              // If we're not already on the target page, redirect
              if (window.location.pathname !== redirectTo) {
                console.log('Performing redirect to:', redirectTo)
                window.location.href = redirectTo
              }
            }, 500)
          }
        }
      })
    }

    return {
      provide: {
        supabase: _supabaseClient
      }
    }
  }
})
