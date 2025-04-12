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

    <!-- Form Content -->
    <div class="container mx-auto px-4 py-8 mb-12">
      <form-container ref="formContainer" />
      
      <!-- Additional Info at bottom of page -->
      <div class="max-w-4xl mx-auto mt-8 text-sm text-gray-500 border-t border-gray-200 pt-4">
        <p>* Required fields</p>
        <p class="mt-2">For any assistance with the application process, please contact our admissions office at 0353 255 0464.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import FormContainer from '~/components/admission/FormContainer.vue';

// Set page metadata
useHead({
  title: 'Class XI Application Form - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Apply for admission to Class XI (Arts & Commerce) at Nishkalanka Mata English School for the 2025-26 academic year' }
  ]
});

// Reference to form container component
const formContainer = ref(null);
</script>
