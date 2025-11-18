/**
 * Supabase Client Composable
 * 
 * Provides a singleton Supabase client instance for the entire application
 * Handles initialization and ensures only one client exists
 * 
 * @returns {Object} Supabase client and helper methods
 */

import { createClient } from '@supabase/supabase-js'

let supabaseClient = null

export function useSupabase() {
  const config = useRuntimeConfig()

  /**
   * Initialize or return existing Supabase client
   * @returns {Object} Supabase client instance
   */
  const getClient = () => {
    if (!supabaseClient) {
      const supabaseUrl = config.public.supabaseUrl
      const supabaseKey = config.public.supabaseKey

      if (!supabaseUrl || !supabaseKey) {
        console.error('Supabase credentials missing in runtime config')
        throw new Error('Supabase configuration is incomplete')
      }

      supabaseClient = createClient(supabaseUrl, supabaseKey, {
        auth: {
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true,
          storage: process.client ? window.localStorage : undefined
        }
      })

      console.log('✅ Supabase client initialized')
    }

    return supabaseClient
  }

  /**
   * Get current authenticated user
   * @returns {Promise<Object|null>} User object or null
   */
  const getCurrentUser = async () => {
    try {
      const client = getClient()
      const { data: { user }, error } = await client.auth.getUser()
      
      if (error) {
        // Silently handle AuthSessionMissingError - it's expected when not logged in
        if (error.name === 'AuthSessionMissingError') {
          return null
        }
        console.error('Error getting current user:', error)
        return null
      }
      
      return user
    } catch (err) {
      // Silently return null for session errors
      if (err.message?.includes('session')) {
        return null
      }
      console.error('Unexpected error getting user:', err)
      return null
    }
  }

  /**
   * Get current session
   * @returns {Promise<Object|null>} Session object or null
   */
  const getCurrentSession = async () => {
    try {
      const client = getClient()
      const { data: { session }, error } = await client.auth.getSession()
      
      if (error) {
        // Silently handle AuthSessionMissingError
        if (error.name === 'AuthSessionMissingError') {
          return null
        }
        console.error('Error getting session:', error)
        return null
      }
      
      return session
    } catch (err) {
      // Silently return null for session errors
      if (err.message?.includes('session')) {
        return null
      }
      console.error('Unexpected error getting session:', err)
      return null
    }
  }

  /**
   * Sign out current user
   * @returns {Promise<void>}
   */
  const signOut = async () => {
    const client = getClient()
    const { error } = await client.auth.signOut()
    
    if (error) {
      console.error('Error signing out:', error)
      throw error
    }
    
    console.log('✅ User signed out successfully')
  }

  return {
    client: getClient(),
    getClient,
    getCurrentUser,
    getCurrentSession,
    signOut
  }
}
