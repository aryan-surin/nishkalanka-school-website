import { createClient } from '@supabase/supabase-js'

export default defineNuxtPlugin((nuxtApp) => {
  // Get the runtime config
  const config = useRuntimeConfig()
  
  // Create Supabase client
  const supabase = createClient(
    config.public.supabaseUrl,
    config.public.supabaseKey
  )

  // For convenience, add it to window object in dev mode
  if (process.dev && process.client) {
    window.$supabase = supabase
  }
  
  // Return the provide object instead of using nuxtApp.provide directly
  // This avoids the "Cannot redefine property" error
  return {
    provide: {
      supabase
    }
  }
})
