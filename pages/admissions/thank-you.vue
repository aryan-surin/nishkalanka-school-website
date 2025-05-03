<template>
  <div>
    <!-- Header Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Application Complete</h1>
        <p class="text-xl text-white text-center mt-4">
          Thank you for applying to Nishkalanka Mata English School
        </p>
      </div>
    </div>

    <!-- Thank You Content -->
    <div class="container mx-auto px-4 py-8 mb-12">
      <div class="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <div class="text-center">
          <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h2 class="text-3xl font-bold text-primary mb-4">Application Submitted Successfully!</h2>
          
          <p class="text-lg text-gray-700 mb-6">
            Your application has been received and your payment has been confirmed. Our admissions team will review your application and contact you shortly.
          </p>
          
          <div v-if="applicationData" class="bg-gray-50 p-6 rounded-md mb-8 text-left">
            <h3 class="text-xl font-semibold text-primary mb-4 border-b pb-2">Application Details</h3>
            
            <div class="mb-4">
              <p><span class="font-semibold">Reference Number:</span> #{{ applicationData.referenceNumber }}</p>
              <p><span class="font-semibold">Applicant Name:</span> {{ applicationData.fullName }}</p>
              <p><span class="font-semibold">Email:</span> {{ applicationData.email }}</p>
              <p><span class="font-semibold">Date Submitted:</span> {{ formatDate(applicationData.submittedDate) }}</p>
            </div>
            
            <div class="bg-green-50 border border-green-100 p-3 rounded text-green-800 text-sm">
              <p class="font-semibold">Payment Status: Completed</p>
            </div>
          </div>
          
          <div class="flex flex-col items-center space-y-4">
            <NuxtLink to="/" class="px-6 py-3 bg-primary hover:bg-blue-800 text-white font-bold rounded-md transition-all duration-300 shadow-lg hover:shadow-xl">
              Return to Homepage
            </NuxtLink>
            
            <button 
              @click="printApplication" 
              class="flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-md transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print Application
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuth } from '~/composables/useAuth';

// Set page metadata
useHead({
  title: 'Application Complete - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Your application to Nishkalanka Mata English School has been submitted successfully.' }
  ]
});

// Auth composable
const { user } = useAuth();

// Application data
const applicationData = ref(null);

// Format date for display
const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Print application
const printApplication = () => {
  window.print();
};

// Fetch application data on mount
onMounted(async () => {
  if (user.value) {
    try {
      const { data, success } = await $fetch('/api/application-status', {
        method: 'POST',
        body: {
          email: user.value.email
        }
      });
      
      if (success && data) {
        applicationData.value = {
          referenceNumber: data.reference_number,
          fullName: data.form_data.fullName,
          email: data.email,
          submittedDate: data.submitted_at
        };
      }
    } catch (err) {
      console.error('Error fetching application data:', err);
    }
  }
});
</script>

<style>
@media print {
  .bg-primary, .container > div:not(.bg-white) {
    display: none;
  }
  
  .shadow-md {
    box-shadow: none !important;
  }
  
  button, a {
    display: none !important;
  }
}
</style>
