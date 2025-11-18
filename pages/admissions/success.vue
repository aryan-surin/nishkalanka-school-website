<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
    <div class="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12">
      
      <!-- Success Icon -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <svg class="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <h1 class="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          Application Submitted Successfully!
        </h1>
        
        <p class="text-lg text-gray-600">
          Thank you for applying to Nishkalanka Mata English School
        </p>
      </div>

      <!-- Form Number -->
      <div class="bg-primary/10 border-2 border-primary rounded-lg p-6 mb-8">
        <p class="text-sm text-gray-600 mb-2 text-center">Your Application Form Number</p>
        <p class="text-3xl font-bold text-primary text-center tracking-wider">
          {{ formNumber || 'N/A' }}
        </p>
        <p class="text-sm text-gray-500 mt-2 text-center">
          Please save this number for future reference
        </p>
        
        <!-- Submission Timestamp -->
        <div v-if="submittedAt" class="mt-4 pt-4 border-t border-primary/20">
          <p class="text-xs text-gray-500 text-center">Submitted on</p>
          <p class="text-sm font-semibold text-gray-700 text-center">
            {{ formatDateTime(submittedAt) }}
          </p>
        </div>
      </div>

      <!-- Next Steps -->
      <div class="mb-8">
        <h2 class="text-xl font-bold text-gray-800 mb-4">What Happens Next?</h2>
        <div class="space-y-4">
          <div class="flex items-start gap-3">
            <div class="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <p class="font-semibold text-gray-800">Application Review</p>
              <p class="text-sm text-gray-600">Our admission team will review your application and documents</p>
            </div>
          </div>
          
          <div class="flex items-start gap-3">
            <div class="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <p class="font-semibold text-gray-800">Document Verification</p>
              <p class="text-sm text-gray-600">We will verify all submitted documents</p>
            </div>
          </div>
          
          <div class="flex items-start gap-3">
            <div class="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <p class="font-semibold text-gray-800">Notification</p>
              <p class="text-sm text-gray-600">You will receive an email/SMS about the admission status within 7-10 working days</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Important Information -->
      <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
        <div class="flex items-start">
          <svg class="h-6 w-6 text-yellow-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
          </svg>
          <div>
            <p class="text-sm font-semibold text-yellow-800">Important Note</p>
            <p class="text-sm text-yellow-700 mt-1">
              Please keep your original documents ready. You may be asked to submit them during the admission process.
            </p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4">
        <NuxtLink
          to="/"
          class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold text-center transition"
        >
          Return to Home
        </NuxtLink>
        
        <button
          @click="printApplication"
          class="flex-1 bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
          </svg>
          Print Confirmation
        </button>
      </div>

      <!-- Contact Info -->
      <div class="mt-8 pt-6 border-t text-center">
        <p class="text-sm text-gray-600 mb-2">For any queries, please contact:</p>
        <p class="text-gray-800">
          <span class="font-semibold">Email:</span> school.nishka@gmail.com
        </p>
        <p class="text-gray-800">
          <span class="font-semibold">Phone:</span> [Add school phone number]
        </p>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

definePageMeta({
  layout: false
})

const route = useRoute()
const formNumber = ref(null)
const submittedAt = ref(null)

onMounted(() => {
  formNumber.value = route.query.formNumber || null
  submittedAt.value = route.query.submittedAt || new Date().toISOString()
  
  if (!formNumber.value) {
    // Redirect to home if no form number
    setTimeout(() => {
      navigateTo('/')
    }, 3000)
  }
})

const formatDateTime = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
}

const printApplication = () => {
  window.print()
}

useHead({
  title: 'Application Submitted - Nishkalanka Mata English School',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
})
</script>

<style scoped>
@media print {
  button, a {
    display: none;
  }
}
</style>
