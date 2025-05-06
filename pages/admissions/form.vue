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
      
      <!-- Form Container - Directly displayed for testing -->
      <form-container 
        v-if="!formSubmitted"
        ref="formContainer"
        :email="testEmail"
        :draft-data="draftData"
        @form-updated="handleFormUpdate"
        @saving-status="updateSavingStatus"
      />
      
      <!-- Success Message (if needed outside of form container) -->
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

// Testing environment - use a placeholder email
const testEmail = 'test@example.com';

// State management
const savingStatus = ref('');
const savingError = ref(false);
const formSubmitted = ref(false);
const referenceNumber = ref('');
const draftData = ref(null);
const formContainer = ref(null);

// Save timeout
let saveTimeout = null;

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
      
      // In test mode, just simulate saving
      // In production, you'd uncomment this:
      /*
      await $fetch('/api/save-application-draft', {
        method: 'POST',
        body: {
          email: testEmail,
          formData
        }
      });
      */
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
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
