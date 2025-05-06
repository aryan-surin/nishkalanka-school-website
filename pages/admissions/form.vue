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
      <!-- Debug Panel -->
      <div v-if="showDebug" class="max-w-md mx-auto mb-4 p-3 bg-gray-100 border border-gray-300 rounded-md text-sm font-mono">
        <div class="flex justify-between mb-2">
          <strong>Authentication Debug</strong>
          <button @click="showDebug = false" class="text-gray-500 hover:text-gray-700">×</button>
        </div>
        <div>
          <p>Is logged in: {{ isLoggedIn }}</p>
          <p>Loading: {{ isLoading }}</p>
          <p>Auth error: {{ authError || 'None' }}</p>
          <p>App status: {{ applicationStatus }}</p>
          <p>Last auth event: {{ lastAuthEvent }}</p>
        </div>
      </div>

      <!-- Login Step -->
      <div v-if="!isLoggedIn" class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold text-primary mb-4">Begin Your Application</h2>
        <p class="text-gray-600 mb-6">Please sign in with Google to start or continue your application.</p>
        
        <button 
          @click="handleLogin"
          class="w-full flex items-center justify-center bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium py-3 px-4 rounded-md transition duration-300 shadow-sm"
          :disabled="isLoading"
        >
          <img 
            :src="googleLogoUrl" 
            alt="Google logo" 
            class="h-5 w-5 mr-3" 
            @error="handleImageError"
          />
          {{ isLoading ? 'Connecting...' : 'Continue with Google' }}
        </button>
        
        <!-- Login with Different Account Option -->
        <div class="mt-3 text-center">
          <button 
            @click="handleLoginWithDifferentAccount" 
            class="text-primary hover:underline text-sm"
            :disabled="isLoading"
          >
            Use a different Google account
          </button>
        </div>
        
        <div class="mt-4 flex justify-between items-center">
          <p v-if="authError" class="text-red-500 text-sm">{{ authError }}</p>
          <button @click="showDebug = !showDebug" class="text-xs text-gray-400 hover:text-gray-600">
            Debug
          </button>
        </div>
        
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
      <template v-else-if="applicationStatus === 'new' || applicationStatus === 'draft' || applicationStatus === 'logged_out' || !applicationStatus">
        <pre>applicationStatus{{ applicationStatus }}</pre>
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

      <!-- Error Fallback - Handle unexpected states -->
      <div v-else class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <div class="text-center">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-primary mb-4">Access Issue</h2>
          <p class="text-gray-600 mb-6">
            We're having trouble accessing your application information. Please try again or contact our admissions office for assistance.
          </p>
          <p class="text-sm text-gray-500 mb-4">
            Status: {{ applicationStatus || 'Unknown' }}
          </p>
          <button 
            @click="resetAndReload" 
            class="inline-block bg-primary hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-md transition duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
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
const { user, loginWithGoogle, logout, isLoading, error: authError } = useAuth();

// Form store
const formStore = useAdmissionFormStore();

// Application status
const applicationStatus = ref('checking');

// Google logo with fallback options
const googleLogoUrl = ref('/images/google-logo.png');
const handleImageError = () => {
  // Try alternative paths if the logo doesn't load
  if (googleLogoUrl.value === '/images/google-logo.png') {
    googleLogoUrl.value = '/images/google.png';
  } else if (googleLogoUrl.value === '/images/google.png') {
    googleLogoUrl.value = 'https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_24dp.png';
  }
};

// Computed property to check if user is logged in
const isLoggedIn = computed(() => !!user.value);

// Debugging state
const showDebug = ref(false);
const lastAuthEvent = ref('None');

// Watch for login state changes
watch(() => user.value, (newValue, oldValue) => {
  if (!oldValue && newValue) {
    lastAuthEvent.value = `Logged in: ${newValue.email} at ${new Date().toLocaleTimeString()}`;
  } else if (oldValue && !newValue) {
    lastAuthEvent.value = `Logged out at ${new Date().toLocaleTimeString()}`;
  }
});

// Handle Google login with enhanced logging
const handleLogin = async () => {
  try {
    console.log('[AUTH] Login attempt started');
    lastAuthEvent.value = `Login attempt: ${new Date().toLocaleTimeString()}`;
    
    // Save current location for redirect after auth
    localStorage.setItem('auth_redirect', '/admissions/form');
    console.log('[AUTH] Saved redirect path to localStorage');
    
    const result = await loginWithGoogle();
    console.log('[AUTH] Login initiated, result:', result);
    lastAuthEvent.value = `Login initiated: ${new Date().toLocaleTimeString()}`;
    
    // Redirect happens in the OAuth flow
    console.log('[AUTH] Waiting for OAuth redirect...');
  } catch (err) {
    console.error('[AUTH] Google login error:', err);
    lastAuthEvent.value = `Login error: ${err.message}`;
  }
};

// Handle login with different account
const handleLoginWithDifferentAccount = async () => {
  try {
    console.log('[AUTH] Login with different account attempt started');
    lastAuthEvent.value = `Different account login: ${new Date().toLocaleTimeString()}`;
    
    // First, log out if user is currently logged in
    if (user.value) {
      await logout();
      console.log('[AUTH] User logged out');
    }
    
    // Save current location for redirect after auth
    localStorage.setItem('auth_redirect', '/admissions/form');
    
    // Add prompt parameter to force Google account selection screen
    const result = await loginWithGoogle({ prompt: 'select_account' });
    console.log('[AUTH] Login with different account initiated, result:', result);
    
    // Redirect happens in the OAuth flow
    console.log('[AUTH] Waiting for OAuth redirect...');
  } catch (err) {
    console.error('[AUTH] Google login with different account error:', err);
    lastAuthEvent.value = `Different account error: ${err.message}`;
  }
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

// Reset and reload the form
const resetAndReload = () => {
  applicationStatus.value = 'checking';
  formStore.resetForm();
  
  // Set a timeout to check status again
  setTimeout(async () => {
    if (user.value) {
      applicationStatus.value = await formStore.checkApplicationStatus() || 'new';
    } else {
      applicationStatus.value = 'logged_out';
    }
  }, 1000);
};

// Enhanced onMounted for better debugging
onMounted(async () => {
  try {
    console.log('[AUTH] Form mounted, checking local storage for auth events');
    const justAuthenticated = localStorage.getItem('just_authenticated');
    if (justAuthenticated) {
      console.log('[AUTH] User just completed authentication flow');
      localStorage.removeItem('just_authenticated');
      lastAuthEvent.value = `Auth completed: ${new Date().toLocaleTimeString()}`;
      
      // Add a small delay to ensure Supabase session is properly established
      // This is critical for accurate application status checking
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    // Check if user is logged in
    console.log('[AUTH] Form mounted, user state:', user.value ? 'Logged in' : 'Not logged in');
    if (user.value) {
      console.log('[AUTH] User is logged in:', user.value.email);
      
      // Initialize form with user data
      formStore.initForm();
      
      // Check application status
      console.log('[AUTH] Checking application status...');
      const status = await formStore.checkApplicationStatus();
      console.log('[AUTH] Application status returned:', status);
      
      // If no existing application, set to 'new' immediately (skip the 'authenticated' step)
      if (!status) {
        console.log('[AUTH] No status returned, setting to new');
        applicationStatus.value = 'new';
      } else {
        console.log('[AUTH] Setting status to:', status);
        applicationStatus.value = status;
        
        // If application is in draft status, load the draft
        if (applicationStatus.value === 'draft') {
          console.log('[AUTH] Loading draft application');
          await formStore.loadDraft();
        }
      }
      
      // Add this to show in debug panel
      lastAuthEvent.value = `Status check: ${applicationStatus.value} at ${new Date().toLocaleTimeString()}`;
      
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
          applicationStatus.value = 'payment_pending';
        }
      } else if (route.query.payment_cancel === 'true') {
        applicationStatus.value = 'payment_pending';
      }
    } else {
      // Not logged in
      console.log('User not logged in');
      applicationStatus.value = 'logged_out';
      
      // Check for auth error
      if (route.query.auth_error) {
        authError.value = 'Authentication failed. Please try again.';
      }
    }
  } catch (err) {
    console.error('[AUTH] Error in form initialization:', err);
    lastAuthEvent.value = `Init error: ${err.message}`;
    applicationStatus.value = 'error';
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