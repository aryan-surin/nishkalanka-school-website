<template>
  <div class="flex items-center justify-center min-h-screen">
    <div class="text-center">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      <p class="mt-4 text-gray-600">Completing authentication...</p>
      <p v-if="error" class="mt-4 text-red-500 text-sm">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSupabase } from '~/composables/useSupabase'

const router = useRouter()
const redirectPath = ref('/admissions/form')
const error = ref(null)

onMounted(async () => {
  try {
    console.log('Auth callback page mounted')
    const { client: supabase } = useSupabase()
    
    // Check if we have a session
    const { data, error: sessionError } = await supabase.auth.getSession()
    
    if (sessionError) throw sessionError
    
    console.log('Auth session check complete')
    
    // Get redirect path from localStorage if previously saved
    const savedRedirect = localStorage.getItem('auth_redirect')
    if (savedRedirect) {
      console.log('Found saved redirect:', savedRedirect)
      redirectPath.value = savedRedirect
      localStorage.removeItem('auth_redirect')
    }
    
    console.log('Redirecting to:', redirectPath.value)
    
    // On successful authentication, set a flag that the user has just authenticated
    localStorage.setItem('just_authenticated', 'true')
    
    // Navigate to the redirect path with a small delay to ensure state is updated
    setTimeout(() => {
      router.replace(redirectPath.value)
    }, 500)
  } catch (err) {
    console.error('Authentication callback error:', err)
    error.value = err.message || 'Authentication error'
    
    // Still redirect to the form but with an error parameter
    setTimeout(() => {
      router.replace('/admissions/form?auth_error=true')
    }, 2000)
  }
})
</script>
