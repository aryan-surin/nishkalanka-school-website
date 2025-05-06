<template>
  <div>
    <!-- Header Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Admission Application</h1>
        <p class="text-xl text-white text-center mt-4">
          Class XI Admissions for the Academic Year 2025-2026
        </p>
        <p class="text-lg text-white text-center mt-2">
          Class XI (WBCHSE -H.S. CODE-207182) ARTS & COMMERCE STREAM
        </p>
      </div>
    </div>

    <!-- Form Container Section -->
    <div class="container mx-auto px-4 py-8 mb-12">
      <!-- Auto-save Status -->
      <div v-if="savingStatus" class="max-w-4xl mx-auto mb-4">
        <div :class="['px-4 py-2 rounded-md flex items-center gap-2', savingError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700']">
          <svg v-if="!savingError" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{{ savingStatus }}</span>
        </div>
      </div>
      
      <!-- Email Verification Section -->
      <div v-if="!userEmail && !formSubmitted" class="max-w-lg mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
        <h2 class="text-xl font-bold text-primary mb-4">Start Your Application</h2>
        <p class="text-gray-600 mb-4">
          Please enter your email address to begin the application process or continue your saved application.
        </p>
        
        <div class="mb-4">
          <label for="email" class="block text-gray-700 font-medium mb-2">Email Address*</label>
          <input 
            type="email" 
            id="email"
            v-model="emailInput"
            @keyup.enter="verifyEmail"
            class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary"
            :class="{'border-red-500': emailError}"
            placeholder="your.email@example.com"
          />
          <p v-if="emailError" class="text-red-500 text-sm mt-1">{{ emailError }}</p>
        </div>
        
        <button 
          @click="verifyEmail" 
          class="w-full px-4 py-2 bg-primary text-white font-medium rounded-md hover:bg-primary/90 transition"
          :disabled="isVerifying"
        >
          <span v-if="isVerifying" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Checking...
          </span>
          <span v-else>Continue</span>
        </button>
      </div>
      
      <!-- Form Container -->
      <form-container 
        v-if="userEmail && !formSubmitted"
        ref="formContainer"
        :email="userEmail"
        :draft-data="draftData"
        @form-updated="handleFormUpdate"
        @saving-status="updateSavingStatus"
      />
      
      <!-- Success Message -->
      <div v-if="formSubmitted" class="max-w-lg mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8 text-center">
        <div class="flex justify-center mb-6">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        
        <h2 class="text-2xl font-bold text-primary mb-4">Application Submitted Successfully!</h2>
        <p class="text-gray-700 mb-6">
          Thank you for applying to Nishkalanka Mata English School. We have received your application and will contact you soon with further instructions.
        </p>
        <p class="text-gray-700 mb-6">
          Your reference number: <span class="font-bold">#{{ referenceNumber }}</span>
        </p>
        
        <NuxtLink to="/" class="px-6 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition">
          Return to Home
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import FormContainer from '~/components/admission/FormContainer.vue';

// Set page metadata
useHead({
  title: 'Class XI Admissions - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Apply online for admission to Class XI (Arts & Commerce) at Nishkalanka Mata English School for the 2025-26 academic year' }
  ]
});

// State management
const userEmail = ref('');
const emailInput = ref('');
const emailError = ref('');
const isVerifying = ref(false);
const savingStatus = ref('');
const savingError = ref(false);
const formSubmitted = ref(false);
const referenceNumber = ref('');
const draftData = ref(null);
const formContainer = ref(null);

// Save timeout
let saveTimeout = null;

// Email verification
const verifyEmail = async () => {
  // Clear previous errors
  emailError.value = '';
  
  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value || !emailRegex.test(emailInput.value)) {
    emailError.value = 'Please enter a valid email address';
    return;
  }
  
  try {
    isVerifying.value = true;
    
    // Check application status in Supabase
    const { status, message } = await $fetch('/api/check-admission', {
      method: 'POST',
      body: { email: emailInput.value }
    });
    
    if (status === 'submitted') {
      // Application already submitted
      emailError.value = message || 'An application with this email already exists';
      isVerifying.value = false;
      return;
    }
    
    // If there's an existing draft, load it
    if (status === 'draft') {
      try {
        const { success, data, message: draftMessage } = await $fetch('/api/application-draft', {
          method: 'POST',
          body: {
            email: emailInput.value,
            action: 'load'
          }
        });
        
        if (success && data) {
          draftData.value = data;
          savingStatus.value = 'Existing application found - resuming from your last saved point';
          setTimeout(() => { savingStatus.value = ''; }, 5000);
        } else {
          console.warn('Draft status reported but no data found:', draftMessage);
          draftData.value = null;
        }
      } catch (draftError) {
        console.error('Error loading draft:', draftError);
        // Continue without draft data
        draftData.value = null;
      }
    } else {
      // New application
      draftData.value = null;
      savingStatus.value = 'Starting new application';
      setTimeout(() => { savingStatus.value = ''; }, 3000);
    }
    
    // Set user email and continue
    userEmail.value = emailInput.value;
    
  } catch (error) {
    console.error('Error verifying email:', error);
    emailError.value = 'An error occurred while checking your email. Please try again.';
  } finally {
    isVerifying.value = false;
  }
};

// Handle form updates for autosave
const handleFormUpdate = (formData) => {
  // Clear any existing timeout
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }
  
  // Set a new timeout to save after 1 second of inactivity
  saveTimeout = setTimeout(async () => {
    try {
      savingStatus.value = 'Saving your progress...';
      savingError.value = false;
      
      // Save draft to Supabase
      await $fetch('/api/application-draft', {
        method: 'POST',
        body: {
          email: userEmail.value,
          action: 'save',
          formData
        }
      });
      
      // Update status message
      savingStatus.value = 'Progress saved';
      setTimeout(() => { savingStatus.value = ''; }, 3000);
      
    } catch (error) {
      console.error('Error saving form:', error);
      savingStatus.value = 'Failed to save progress';
      savingError.value = true;
    }
  }, 1000);
};

// Update saving status based on child component events
const updateSavingStatus = (message, isError = false) => {
  savingStatus.value = message;
  savingError.value = isError;
  
  if (!isError) {
    setTimeout(() => { savingStatus.value = ''; }, 3000);
  }
};
</script>

<style scoped>
/* Add any page-specific styles here */
</style>
