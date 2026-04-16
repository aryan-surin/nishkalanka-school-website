<template>
  <div class="min-h-screen bg-gradient-to-br from-primary via-blue-700 to-blue-900 flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
      
      <!-- Loading State -->
      <div v-if="status === 'processing'" class="text-center">
        <div class="mb-6">
          <div class="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">Authenticating...</h2>
        <p class="text-gray-600">Please wait while we sign you in</p>
      </div>

      <!-- Success State -->
      <div v-else-if="status === 'success'" class="text-center">
        <div class="mb-6">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
            <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">Success!</h2>
        <p class="text-gray-600 mb-4">{{ message }}</p>
        <p class="text-sm text-gray-500">Redirecting to admission form...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="status === 'error'" class="text-center">
        <div class="mb-6">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full">
            <svg class="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </div>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">Authentication Failed</h2>
        <p class="text-gray-600 mb-6">{{ message }}</p>
        <NuxtLink 
          to="/" 
          class="inline-block bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Return to Home
        </NuxtLink>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuth } from '~/composables/useAuth'
import { useRoute } from 'vue-router'

definePageMeta({
  layout: false // No header/footer for auth callback
})

const route = useRoute()
const { initAuth, checkAuth, getAuthRedirect } = useAuth()

const status = ref('processing')
const message = ref('Verifying your credentials...')

/**
 * Handle authentication callback from Google OAuth
 */
const handleCallback = async () => {
  try {
    console.log('🔐 Processing auth callback...')
    
    // Check for error in URL parameters
    const error = route.query.error
    const errorDescription = route.query.error_description

    if (error) {
      console.error('❌ Auth error from URL:', error, errorDescription)
      status.value = 'error'
      message.value = errorDescription || 'Authentication was cancelled or failed'
      return
    }

    // Initialize auth and wait for session
    await initAuth()
    
    // Small delay to ensure session is fully set
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Check if authentication was successful
    const isAuthenticated = await checkAuth()

    if (!isAuthenticated) {
      throw new Error('Failed to establish authenticated session')
    }

    console.log('✅ Authentication successful')
    status.value = 'success'
    message.value = 'Signed in successfully!'

    // Get redirect path or default to admission form
    // TODO: For now, we will redirect to the home page since the apply page is disabled. We can change this back to the apply page once it's ready.
    // const redirectPath = getAuthRedirect() || '/admissions/apply'

    console.log('🔄 Redirecting to:', redirectPath)

    // Use window.location for reliable hard redirect
    setTimeout(() => {
      if (process.client) {
        window.location.href = redirectPath
      }
    }, 1500)

  } catch (err) {
    console.error('❌ Callback handler error:', err)
    status.value = 'error'
    message.value = err.message || 'An unexpected error occurred during sign-in'
  }
}

// Process callback on mount
onMounted(() => {
  handleCallback()
})

useHead({
  title: 'Authenticating - Nishkalanka Mata English School',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
})
</script>
