<template>
  <div>
    <!-- Header Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Admission Application</h1>
        <p class="text-xl text-white text-center mt-4">
          Please fill out this form to apply for admission for the academic year 2025-2026
        </p>
        <p class="text-lg text-white text-center mt-2">
          Class XI (WBCHSE -H.S. CODE-207182) ARTS & COMMERCE STREAM
        </p>
      </div>
    </div>

    <!-- Auth/Form Content -->
    <div class="container mx-auto px-4 py-8 mb-12">
      <!-- Login Step -->
      <div v-if="!isLoggedIn" class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold text-primary mb-4">Begin Your Application</h2>
        <p class="text-gray-600 mb-6">Please sign in with Google to start or continue your application.</p>
        
        <button 
          @click="handleLogin"
          class="w-full flex items-center justify-center bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium py-3 px-4 rounded-md transition duration-300 shadow-sm"
          :disabled="isLoading"
        >
          <img src="/images/google-logo.png" alt="Google logo" class="h-5 w-5 mr-3" />
          {{ isLoading ? 'Connecting...' : 'Continue with Google' }}
        </button>
        
        <p v-if="authError" class="mt-4 text-red-500 text-sm">{{ authError }}</p>
        
        <p class="mt-6 text-sm text-gray-500">
          By continuing, you agree to our <a href="/privacy" class="text-primary hover:underline">Privacy Policy</a> and <a href="/terms" class="text-primary hover:underline">Terms of Service</a>.
        </p>
      </div>
      
      <!-- Application Status Check -->
      <div v-else-if="applicationStatus === 'checking'" class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <div class="flex justify-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
        <p class="text-center mt-4 text-gray-600">Checking application status...</p>
      </div>
      
      <!-- Already Submitted Message -->
      <div v-else-if="applicationStatus === 'submitted'" class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <div class="text-center">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-primary mb-4">Application Already Submitted</h2>
          <p class="text-gray-600 mb-6">
            You have already submitted an application for this academic year. You can check your application status on the dashboard.
          </p>
          <NuxtLink to="/admissions/status" class="inline-block bg-primary hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-md transition duration-300">
            View Status
          </NuxtLink>
        </div>
      </div>
      
      <!-- Payment Pending Message -->
      <div v-else-if="applicationStatus === 'payment_pending'" class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <div class="text-center">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 text-yellow-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-primary mb-4">Payment Pending</h2>
          <p class="text-gray-600 mb-6">
            Your application has been submitted but payment is pending. Please complete the payment to finalize your application.
          </p>
          <button 
            @click="resumePayment" 
            class="inline-block bg-accent hover:bg-yellow-500 text-primary font-bold py-2 px-6 rounded-md transition duration-300"
          >
            Complete Payment
          </button>
        </div>
      </div>
      
      <!-- Full Application Form -->
      <template v-else-if="applicationStatus === 'new' || applicationStatus === 'draft'">
        <div v-if="formStore.isDraftLoaded" class="max-w-4xl mx-auto mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md text-blue-700">
          <p class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            We've loaded your draft application. You can continue where you left off.
          </p>
        </div>
        
        <div v-if="formStore.currentStep === 5" class="max-w-2xl mx-auto">
          <payment-summary 
            :reference-number="formStore.referenceNumber"
            @payment-complete="handlePaymentComplete"
          />
        </div>
        <div v-else>
          <form-container />
        </div>
        
        <transition name="fade">
          <div v-if="formStore.lastSaved" class="fixed bottom-4 right-4 bg-green-50 text-green-800 px-4 py-2 rounded-md shadow-md border border-green-200">
            Last saved: {{ formatLastSaved(formStore.lastSaved) }}
          </div>
        </transition>
        
        <!-- Additional Info at bottom of page -->
        <div class="max-w-4xl mx-auto mt-8 text-sm text-gray-500 border-t border-gray-200 pt-4">
          <p>* Required fields</p>
          <p class="mt-2">For any assistance with the application process, please contact our admissions office at 0353 255 0464.</p>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuth } from '~/composables/useAuth';
import { useAdmissionFormStore } from '~/stores/admissionForm';
import { useRouter, useRoute } from 'vue-router';

// Set page metadata
useHead({
  title: 'Class XI Application Form - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Apply for admission to Class XI (Arts & Commerce) at Nishkalanka Mata English School for the 2025-26 academic year' }
  ]
});

// Router and route for navigation and query params
const router = useRouter();
const route = useRoute();

// Auth composable
const { user, loginWithGoogle, isLoading, error: authError } = useAuth();

// Form store
const formStore = useAdmissionFormStore();

// Application status
const applicationStatus = ref('checking');

// Computed property to check if user is logged in
const isLoggedIn = computed(() => !!user.value);

// Handle Google login
const handleLogin = async () => {
  await loginWithGoogle();
  // Redirect happens in the OAuth flow
};

// Format last saved time
const formatLastSaved = (date) => {
  if (!date) return '';
  
  // If it's a string, convert to Date
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit'
  });
};

// Resume payment if interrupted
const resumePayment = async () => {
  try {
    const { url } = await $fetch('/api/stripe/resume-payment', {
      method: 'POST',
      body: {
        email: user.value.email
      }
    });
    
    if (url) {
      window.location.href = url;
    } else {
      throw new Error('Could not retrieve payment session');
    }
  } catch (err) {
    console.error('Error resuming payment:', err);
  }
};

// Handle payment completion callback
const handlePaymentComplete = () => {
  router.push('/admissions/thank-you');
};

// Check for payment success/cancel query params
onMounted(async () => {
  // Check if user is logged in
  if (user.value) {
    // Initialize form with user data
    formStore.initForm();
    
    // Check application status
    applicationStatus.value = await formStore.checkApplicationStatus();
    
    // If application is in draft status, load the draft
    if (applicationStatus.value === 'draft') {
      await formStore.loadDraft();
    }
    
    // Check if returning from payment
    if (route.query.payment_success === 'true') {
      // Verify payment with server
      try {
        await $fetch('/api/stripe/verify-payment', {
          method: 'POST',
          body: {
            email: user.value.email,
            sessionId: route.query.session_id
          }
        });
        
        router.push('/admissions/thank-you');
      } catch (err) {
        console.error('Error verifying payment:', err);
      }
    } else if (route.query.payment_cancel === 'true') {
      applicationStatus.value = 'payment_pending';
    }
  } else {
    applicationStatus.value = 'logged_out';
  }
});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>