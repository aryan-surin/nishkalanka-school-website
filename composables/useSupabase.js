import { createClient } from '@supabase/supabase-js'
import { ref } from 'vue'
import { useRuntimeConfig } from 'nuxt/app'

// Create a singleton instance outside of the function
let _supabaseClient = null

export function useSupabase() {
  // Get the currently logged in user
  const user = ref(null)
  
  // Initialize client only once
  if (!_supabaseClient) {
    // Get runtime config
    const config = useRuntimeConfig()
    
    // Create a single supabase client for interacting with your database
    _supabaseClient = createClient(
      config.public.supabaseUrl,
      config.public.supabaseKey,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: 'supabase-auth',
          storage: {
            // Force the storage to use localStorage instead of cookieStorage
            // This can help with session persistence across page reloads
            getItem: (key) => {
              try {
                return JSON.parse(localStorage.getItem(key) || 'null')
              } catch {
                return null
              }
            },
            setItem: (key, value) => {
              try {
                localStorage.setItem(key, JSON.stringify(value))
                console.log('Session data stored in localStorage')
              } catch (e) {
                console.error('Error storing session in localStorage:', e)
              }
            },
            removeItem: (key) => {
              try {
                localStorage.removeItem(key)
              } catch (e) {
                console.error('Error removing session from localStorage:', e)
              }
            }
          }
        }
      }
    )
    
    console.log('Supabase client initialized with URL:', config.public.supabaseUrl)
    
    // Test if session retrieval works
    _supabaseClient.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('Error testing Supabase session retrieval:', error)
      } else {
        console.log('Supabase session test:', data.session ? 'Session exists' : 'No session')
      }
    })
  }
  
  // Get the currently logged in user
  async function getUser() {
    try {
      const { data, error } = await _supabaseClient.auth.getUser()
      if (error) throw error
      user.value = data.user
      return user.value
    } catch (err) {
      console.error('Error getting user:', err)
      return null
    }
  }
  
  // Access to supabase client
  return {
    supabase: _supabaseClient,
    user,
    getUser
  }
}
