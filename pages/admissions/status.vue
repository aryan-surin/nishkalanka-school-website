<!--
  Admission Application Status Checking Page
  
  Purpose: Allow users to check their admission application status using form number
  
  Features:
  - Form number input with validation
  - Real-time status checking from Supabase
  - Display application details
  - Show current status (pending, approved, rejected)
  - Download option (future enhancement)
  
  Dependencies:
  - useSupabase composable
-->

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
    <div class="max-w-4xl mx-auto">
      
      <!-- Header -->
      <div class="text-center mb-10">
        <h1 class="text-4xl font-bold text-gray-800 mb-3">
          Check Application Status
        </h1>
        <p class="text-lg text-gray-600">
          Enter your form number to track your admission application
        </p>
      </div>

      <!-- Search Form -->
      <div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <form @submit.prevent="checkStatus">
          <div class="flex flex-col md:flex-row gap-4">
            <div class="flex-1">
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                Form Number <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formNumber"
                type="text"
                placeholder="e.g., NMES-2026-001234"
                required
                class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-lg"
                :disabled="checking"
              />
              <p class="text-sm text-gray-500 mt-1">
                Format: NMES-YYYY-XXXXXX
              </p>
            </div>

            <div class="md:self-end">
              <button
                type="submit"
                :disabled="checking || !formNumber"
                class="w-full md:w-auto px-8 py-3 bg-primary hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <svg v-if="checking" class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span v-else>Check Status</span>
              </button>
            </div>
          </div>
        </form>

        <!-- Error Message -->
        <div v-if="error" class="mt-4 bg-red-50 border-l-4 border-red-400 p-4">
          <div class="flex">
            <svg class="h-5 w-5 text-red-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
            </svg>
            <p class="text-sm text-red-700">{{ error }}</p>
          </div>
        </div>
      </div>

      <!-- Application Details -->
      <div v-if="application" class="bg-white rounded-2xl shadow-xl overflow-hidden">
        
        <!-- Status Banner -->
        <div 
          class="px-8 py-6"
          :class="getStatusColor(application.status)"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-semibold opacity-90 mb-1">Application Status</p>
              <p class="text-2xl font-bold">{{ getStatusText(application.status) }}</p>
              <p v-if="['submitted', 'pending'].includes(application.status)" class="text-sm mt-2 opacity-80">
                Your application is being reviewed. You will be notified once a decision is made.
              </p>
            </div>
            <div class="text-5xl">
              {{ getStatusIcon(application.status) }}
            </div>
          </div>
        </div>

        <!-- Application Info -->
        <div class="p-8">
          <div class="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="text-sm text-gray-600 mb-1">Form Number</p>
              <p class="text-lg font-bold text-gray-800">{{ application.form_number }}</p>
            </div>

            <div>
              <p class="text-sm text-gray-600 mb-1">Applied On</p>
              <p class="text-lg font-semibold text-gray-800">{{ formatDate(application.created_at) }}</p>
            </div>

            <div>
              <p class="text-sm text-gray-600 mb-1">Student Name</p>
              <p class="text-lg font-semibold text-gray-800">{{ application.student_name }}</p>
            </div>

            <div>
              <p class="text-sm text-gray-600 mb-1">Class Applied For</p>
              <p class="text-lg font-semibold text-gray-800">{{ application.admission_for_class }}</p>
            </div>

            <div>
              <p class="text-sm text-gray-600 mb-1">Father's Name</p>
              <p class="text-lg font-semibold text-gray-800">{{ application.father_name }}</p>
            </div>

            <div>
              <p class="text-sm text-gray-600 mb-1">Mobile Number</p>
              <p class="text-lg font-semibold text-gray-800">{{ application.mobile_number }}</p>
            </div>
          </div>

          <!-- Status Timeline (Future Enhancement) -->
          <div v-if="application.status !== 'draft'" class="border-t pt-6">
            <h3 class="text-lg font-bold text-gray-800 mb-4">Application Timeline</h3>
            
            <div class="space-y-4">
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <p class="font-semibold text-gray-800">Application Submitted</p>
                  <p class="text-sm text-gray-600">{{ formatDate(application.created_at) }}</p>
                </div>
              </div>

              <div class="flex items-start gap-4" :class="['submitted', 'pending'].includes(application.status) ? '' : 'opacity-50'">
                <div class="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                     :class="['submitted', 'pending'].includes(application.status) ? 'bg-yellow-100' : 'bg-gray-100'">
                  <svg v-if="['submitted', 'pending'].includes(application.status)" class="w-5 h-5 text-yellow-600 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                  </svg>
                  <svg v-else class="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <p class="font-semibold text-gray-800">Under Review</p>
                  <p class="text-sm text-gray-600">
                    {{ ['submitted', 'pending'].includes(application.status) ? 'Currently being reviewed by admissions team' : formatDate(application.updated_at) }}
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-4" :class="['approved', 'rejected', 'waitlisted'].includes(application.status) ? '' : 'opacity-50'">
                <div class="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                     :class="['approved', 'rejected', 'waitlisted'].includes(application.status) ? 'bg-green-100' : 'bg-gray-100'">
                  <svg class="w-5 h-5" :class="['approved', 'rejected', 'waitlisted'].includes(application.status) ? 'text-green-600' : 'text-gray-400'" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <p class="font-semibold text-gray-800">Final Decision</p>
                  <p class="text-sm text-gray-600">
                    {{ ['approved', 'rejected', 'waitlisted'].includes(application.status) ? formatDate(application.updated_at) : 'Awaiting decision' }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Admin Comments (if any) -->
          <div v-if="application.admin_comments" class="border-t mt-6 pt-6">
            <h3 class="text-lg font-bold text-gray-800 mb-2">Comments from School</h3>
            <div class="bg-gray-50 rounded-lg p-4">
              <p class="text-gray-700">{{ application.admin_comments }}</p>
            </div>
          </div>

          <!-- Rejected Application Notice -->
          <div v-if="application.status === 'rejected'" class="border-t mt-6 pt-6">
            <div class="bg-red-50 border-l-4 border-red-400 p-4 rounded">
              <div class="flex items-start">
                <svg class="h-6 w-6 text-red-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                </svg>
                <div>
                  <p class="text-sm font-semibold text-red-800">Application Rejected</p>
                  <p class="text-sm text-red-700 mt-1">
                    Unfortunately, your application has been rejected. This decision is final and cannot be appealed. 
                    You may contact the school office for more information.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Approved Application Notice -->
          <div v-if="application.status === 'approved'" class="border-t mt-6 pt-6">
            <div class="bg-green-50 border-l-4 border-green-400 p-4 rounded">
              <div class="flex items-start">
                <svg class="h-6 w-6 text-green-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <div>
                  <p class="text-sm font-semibold text-green-800">Congratulations! Application Approved</p>
                  <p class="text-sm text-green-700 mt-1">
                    Your application has been approved. Please contact the school office to complete the admission process and submit original documents.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Waitlisted Application Notice -->
          <div v-if="application.status === 'waitlisted'" class="border-t mt-6 pt-6">
            <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <div class="flex items-start">
                <svg class="h-6 w-6 text-blue-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                </svg>
                <div>
                  <p class="text-sm font-semibold text-blue-800">Application Waitlisted</p>
                  <p class="text-sm text-blue-700 mt-1">
                    Your application has been placed on the waitlist. You will be notified if a seat becomes available. Please keep checking your status regularly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t">
            <NuxtLink
              to="/"
              class="flex-1 text-center px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold transition"
            >
              Return to Home
            </NuxtLink>
            
            <button
              @click="printDetails"
              class="flex-1 px-6 py-3 bg-primary hover:bg-blue-700 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
              </svg>
              Print Details
            </button>
          </div>
        </div>
      </div>

      <!-- Help Section -->
      <div class="mt-8 bg-white rounded-2xl shadow-xl p-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-4">Need Help?</h2>
        
        <div class="space-y-4 text-gray-600">
          <div class="flex items-start gap-3">
            <svg class="w-5 h-5 text-primary flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
            </svg>
            <div>
              <p class="font-semibold text-gray-800">Email</p>
              <p>school.nishka@gmail.com</p>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <svg class="w-5 h-5 text-primary flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            <div>
              <p class="font-semibold text-gray-800">Phone</p>
              <p>[Add school phone number]</p>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <svg class="w-5 h-5 text-primary flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
            </svg>
            <div>
              <p class="font-semibold text-gray-800">Office Hours</p>
              <p>Monday - Friday: 9:00 AM - 4:00 PM<br/>Saturday: 9:00 AM - 12:00 PM</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const route = useRoute()
const { getClient } = useSupabase()

// State
const formNumber = ref('')
const application = ref(null)
const checking = ref(false)
const error = ref(null)

/**
 * Check application status
 */
const checkStatus = async (formNumberParam = null) => {
  const numberToCheck = formNumberParam || formNumber.value.trim()
  
  if (!numberToCheck) {
    error.value = 'Please enter a form number'
    return
  }

  checking.value = true
  error.value = null
  application.value = null

  try {
    const supabase = getClient()
    
    const { data, error: fetchError } = await supabase
      .from('applications')
      .select('*')
      .eq('form_number', numberToCheck)
      .single()

    if (fetchError) {
      if (fetchError.code === 'PGRST116') {
        error.value = 'No application found with this form number'
      } else {
        throw fetchError
      }
    } else {
      application.value = data
      formNumber.value = numberToCheck
    }
  } catch (err) {
    console.error('Error checking status:', err)
    error.value = 'Failed to check status. Please try again.'
  } finally {
    checking.value = false
  }
}

/**
 * Auto-check if form number provided in query params
 */
onMounted(() => {
  const queryFormNumber = route.query.formNumber
  if (queryFormNumber) {
    console.log('📋 Auto-loading application:', queryFormNumber)
    checkStatus(queryFormNumber)
  }
})

/**
 * Get status display text
 */
const getStatusText = (status) => {
  const statusMap = {
    'draft': 'Draft',
    'submitted': 'Under Review',
    'pending': 'Under Review',
    'approved': 'Approved',
    'rejected': 'Rejected',
    'waitlisted': 'Waitlisted'
  }
  return statusMap[status] || status
}

/**
 * Get status color classes
 */
const getStatusColor = (status) => {
  const colorMap = {
    'draft': 'bg-gray-100 text-gray-800',
    'submitted': 'bg-yellow-100 text-yellow-800',
    'pending': 'bg-yellow-100 text-yellow-800',
    'approved': 'bg-green-100 text-green-800',
    'rejected': 'bg-red-100 text-red-800',
    'waitlisted': 'bg-blue-100 text-blue-800'
  }
  return colorMap[status] || 'bg-gray-100 text-gray-800'
}

/**
 * Get status icon
 */
const getStatusIcon = (status) => {
  const iconMap = {
    'draft': '📝',
    'submitted': '⏳',
    'pending': '⏳',
    'approved': '✅',
    'rejected': '❌',
    'waitlisted': '⏸️'
  }
  return iconMap[status] || '📄'
}

/**
 * Format date for display
 */
const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', { 
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Print application details
 */
const printDetails = () => {
  window.print()
}

useHead({
  title: 'Check Admission Status - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Check your admission application status at Nishkalanka Mata English School' }
  ]
})
</script>

<style scoped>
@media print {
  .no-print, button, a {
    display: none;
  }
}
</style>
