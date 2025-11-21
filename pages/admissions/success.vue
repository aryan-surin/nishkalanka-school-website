<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
      
      <!-- Redirect Icon -->
      <div class="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
        <svg class="w-12 h-12 text-primary animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
        </svg>
      </div>
      
      <h1 class="text-2xl font-bold text-gray-800 mb-3">
        Redirecting to Application...
      </h1>
      
      <p class="text-gray-600 mb-6">
        Please visit the application page to view your submission status.
      </p>

      <NuxtLink
        to="/admissions/apply"
        class="inline-block bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
      >
        Go to Application Page
      </NuxtLink>

    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

definePageMeta({
  layout: false
})

onMounted(() => {
  // Redirect to apply page after 2 seconds
  setTimeout(() => {
    navigateTo('/admissions/apply')
  }, 2000)
})

useHead({
  title: 'Redirecting - Nishkalanka Mata English School',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
})
</script>
