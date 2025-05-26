export default defineNuxtPlugin((nuxtApp) => {
  // This plugin ensures Supabase auth is properly hydrated on page loads
  
  if (process.client) {
    const { $supabase } = useNuxtApp()
    
    console.log('Supabase auth plugin initializing')
    
    // Check for auth in URL on initial load (helps with OAuth redirects)
    const checkForAuthInUrl = async () => {
      try {
        const { error } = await $supabase.auth.getSession()
        if (error) {
          console.error('Error getting auth session:', error)
        }
      } catch (err) {
        console.error('Exception in auth check:', err)
      }
    }
    
    // Run on client-side only
    checkForAuthInUrl()
    
    // Add a global error handler for Supabase auth issues
    window.addEventListener('error', (event) => {
      if (event.error && event.error.message && 
         (event.error.message.includes('supabase') || event.error.message.includes('auth'))) {
        console.error('Supabase auth error detected:', event.error)
      }
    })
  }
})
