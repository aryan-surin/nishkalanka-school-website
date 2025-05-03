import { createClient } from '@supabase/supabase-js'

export const useSupabase = () => {
  // Try to get from Nuxt app first
  const nuxtApp = useNuxtApp()
  
  // If plugin is available, use it
  if (nuxtApp.$supabase) {
    return {
      client: nuxtApp.$supabase,
      
      // Auth helper methods
      auth: {
        signInWithOAuth: (provider, options = {}) => {
          return nuxtApp.$supabase.auth.signInWithOAuth({
            provider,
            options: {
              redirectTo: `${window.location.origin}/auth/callback`,
              ...options
            }
          })
        },
        
        signOut: () => nuxtApp.$supabase.auth.signOut(),
        
        getSession: () => nuxtApp.$supabase.auth.getSession(),
        
        getUser: () => nuxtApp.$supabase.auth.getUser(),
        
        onAuthStateChange: (callback) => {
          return nuxtApp.$supabase.auth.onAuthStateChange((event, session) => {
            callback(event, session)
          })
        }
      },
      
      // Database helper methods
      from: (table) => nuxtApp.$supabase.from(table)
    }
  }
  
  // Fallback - create a new client if plugin wasn't loaded yet
  // This should be rare but can happen during SSR or early in the lifecycle
  console.warn('Supabase plugin not available, creating new client')
  const config = useRuntimeConfig()
  const supabase = createClient(config.public.supabaseUrl, config.public.supabaseKey)
  
  return {
    client: supabase,
    auth: {
      // Same methods as above
      signInWithOAuth: (provider, options = {}) => {
        return supabase.auth.signInWithOAuth({
          provider,
          options: {
            redirectTo: `${window.location.origin}/auth/callback`,
            ...options
          }
        })
      },
      signOut: () => supabase.auth.signOut(),
      getSession: () => supabase.auth.getSession(),
      getUser: () => supabase.auth.getUser(),
      onAuthStateChange: (callback) => {
        return supabase.auth.onAuthStateChange((event, session) => {
          callback(event, session)
        })
      }
    },
    from: (table) => supabase.from(table)
  }
}
