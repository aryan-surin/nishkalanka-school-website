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

    <!-- Email Verification and Form Content -->
    <div class="container mx-auto px-4 py-8 mb-12">
      <!-- Email Verification Step -->
      <div v-if="!emailVerified" class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 class="text-2xl font-bold text-primary mb-4">Begin Your Application</h2>
        <p class="text-gray-600 mb-6">Please enter your email address to start the application process.</p>
        
        <form @submit.prevent="verifyEmail">
          <div class="mb-4">
            <label for="email" class="block text-gray-700 font-medium mb-2">Email Address*</label>
            <input 
              type="email" 
              id="email"
              v-model="email"
              placeholder="your.email@example.com"
              required
              class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
            />
          </div>
          
          <button 
            type="submit" 
            class="w-full bg-primary hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-md transition duration-300"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? 'Processing...' : 'Continue' }}
          </button>
          
          <p v-if="error" class="mt-4 text-red-500 text-sm">{{ error }}</p>
        </form>
        
        <p class="mt-6 text-sm text-gray-500">
          Already submitted an application? <a href="/admissions/status" class="text-primary hover:underline">Check status</a>
        </p>
      </div>
      
      <!-- Full Form after Email Verification -->
      <template v-else>
        <div v-if="isDraftLoaded" class="max-w-4xl mx-auto mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md text-blue-700">
          <p class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            We've loaded your draft application. You can continue where you left off.
          </p>
        </div>
        
        <form-container 
          ref="formContainer" 
          :email="email" 
          :draft-data="draftData"
          @form-updated="handleFormUpdate"
          @saving-status="updateSavingStatus"
        />
        
        <transition name="fade">
          <div v-if="saveStatus" class="fixed bottom-4 right-4 bg-green-50 text-green-800 px-4 py-2 rounded-md shadow-md border border-green-200">
            {{ saveStatus }}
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
import { ref, watch } from 'vue';
import FormContainer from '~/components/admission/FormContainer.vue';
import { useRouter } from 'vue-router';

// Set page metadata
useHead({
  title: 'Class XI Application Form - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Apply for admission to Class XI (Arts & Commerce) at Nishkalanka Mata English School for the 2025-26 academic year' }
  ]
});

// Router for navigation
const router = useRouter();

// Reference to form container component
const formContainer = ref(null);

// Email verification
const email = ref('');
const emailVerified = ref(false);
const isSubmitting = ref(false);
const error = ref('');

// Draft handling
const draftData = ref(null);
const isDraftLoaded = ref(false);
const saveStatus = ref('');
const saveStatusTimeout = ref(null);

// Function to verify email and proceed to form
const verifyEmail = async () => {
  if (!email.value) {
    error.value = 'Please enter your email address';
    return;
  }
  
  isSubmitting.value = true;
  error.value = '';
  
  try {
    // Call the API to check admission status
    const res = await $fetch('/api/check-admission', {
      method: 'POST',
      body: { email: email.value }
    });

    // Handle the response based on status
    if (res.status === 'submitted') {
      // Redirect to a page showing application is already submitted
      router.push(`/admissions/status?email=${encodeURIComponent(email.value)}`);
    } else if (res.status === 'draft') {
      // Load the draft data
      await loadDraftData();
      emailVerified.value = true;
    } else {
      // New application, proceed with the form
      emailVerified.value = true;
    }
  } catch (err) {
    console.error('Error verifying email:', err);
    error.value = err.message || 'Something went wrong. Please try again.';
  } finally {
    isSubmitting.value = false;
  }
};

// Load draft data from Supabase
const loadDraftData = async () => {
  try {
    const response = await $fetch('/api/application-draft', {
      method: 'POST',
      body: { email: email.value, action: 'load' }
    });
    
    if (response.data) {
      draftData.value = response.data;
      isDraftLoaded.value = true;
      
      // Show "Draft Loaded" status
      updateSavingStatus('Draft loaded successfully');
    }
  } catch (err) {
    console.error('Error loading draft:', err);
    error.value = 'Unable to load your draft application. Please try again.';
  }
};

// Handle form updates for autosaving
const handleFormUpdate = async (formData) => {
  try {
    await $fetch('/api/application-draft', {
      method: 'POST',
      body: {
        email: email.value,
        action: 'save',
        formData
      }
    });
    
    updateSavingStatus('Draft saved');
  } catch (err) {
    console.error('Error saving draft:', err);
    updateSavingStatus('Error saving draft', true);
  }
};

// Update saving status with auto-dismiss
const updateSavingStatus = (message, isError = false) => {
  saveStatus.value = message;
  
  if (saveStatusTimeout.value) {
    clearTimeout(saveStatusTimeout.value);
  }
  
  saveStatusTimeout.value = setTimeout(() => {
    saveStatus.value = '';
  }, 3000);
};
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
