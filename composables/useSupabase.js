import { createClient } from '@supabase/supabase-js'
import { ref } from 'vue'
import { useRuntimeConfig } from 'nuxt/app'

// Create a singleton instance outside of the function
let _supabaseClient = null
let _clientInitializationPromise = null;

export function useSupabase() {
  // Get the currently logged in user
  const user = ref(null)
  
  // Initialize client only once
  if (!_supabaseClient) {
    if (!_clientInitializationPromise) {
      _clientInitializationPromise = (async () => {
        try {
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
                detectSessionInUrl: true, // Important for OAuth callback
                storageKey: 'supabase.auth.token', // Align with observed localStorage key
              }
            }
          )
          
          console.log('Supabase client initialized with URL:', config.public.supabaseUrl)
          
          // Test if session retrieval works
          const { data, error } = await _supabaseClient.auth.getSession();
          if (error) {
            console.error('Error testing Supabase session retrieval during init:', error)
          } else {
            console.log('Supabase session test during init:', data.session ? `Session exists for ${data.session.user.email}` : 'No session during init')
            if (data.session) {
              user.value = data.session.user; // Initialize user ref if session exists
            }
          }
        } catch (e) {
          console.error("Failed to initialize Supabase client:", e);
          _supabaseClient = null; // Reset on failure
        } finally {
          _clientInitializationPromise = null; // Clear promise once resolved or rejected
        }
      })();
    }
  }
  
  async function getUser() {
    const client = await getSupabaseClient();
    if (!client) {
      console.warn("Supabase client not initialized yet, cannot get user.");
      return null;
    }
    try {
      const { data, error } = await client.auth.getUser()
      if (error) throw error
      user.value = data.user // Keep user ref in sync
      return user.value
    } catch (err) {
      console.error('Error getting user:', err)
      user.value = null; // Clear user on error
      return null
    }
  }
  
  async function getSupabaseClient() {
    if (!_supabaseClient && _clientInitializationPromise) {
      await _clientInitializationPromise;
    }
    if (!_supabaseClient) {
      // This case should ideally not be hit if initialization logic is sound
      // and useSupabase is called at appropriate times (e.g. within setup() or onMounted())
      console.error("Supabase client is still not available after awaiting initialization. This might indicate an issue with the initialization process or timing.");
      // Fallback: Attempt to re-initialize. This is a defensive measure.
      if (!_clientInitializationPromise) { // Ensure we don't stack promises if called rapidly before first init completes
          const config = useRuntimeConfig();
         _supabaseClient = createClient(config.public.supabaseUrl, config.public.supabaseKey, {
            auth: { persistSession: true, storageKey: 'supabase.auth.token' , autoRefreshToken: true, detectSessionInUrl: true}
          });
          console.log("Re-initialized Supabase client as a fallback because it was null.");
      } else {
        await _clientInitializationPromise; // Wait if another init was somehow triggered
      }
    }
    return _supabaseClient;
  }

  return {
    supabase: _supabaseClient, // Direct access, might be null initially
    getSupabaseClient, // Async getter for initialized client
    user, 
    getUser
  }
}
