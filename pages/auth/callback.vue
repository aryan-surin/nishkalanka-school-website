<template>
  <div class="flex items-center justify-center min-h-screen">
    <div class="text-center">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      <p class="mt-4 text-gray-600">Completing authentication...</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const redirectPath = ref('/admissions/form')

onMounted(async () => {
  try {
    const { supabase } = useSupabase()
    
    // Check if we have a session
    const { data, error } = await supabase.auth.getSession()
    
    if (error) throw error
    
    // Get redirect path from localStorage if previously saved
    const savedRedirect = localStorage.getItem('auth_redirect')
    if (savedRedirect) {
      redirectPath.value = savedRedirect
      localStorage.removeItem('auth_redirect')
    }
    
    // Navigate to the redirect path
    router.replace(redirectPath.value)
  } catch (error) {
    console.error('Authentication error:', error)
    router.replace('/admissions/form?auth_error=true')
  }
})
</script>
