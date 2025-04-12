<template>
  <div>
    <h2 class="text-2xl font-bold text-primary mb-6 text-center">Class XI Admission Confirmation</h2>
    <p class="text-gray-700 mb-6 text-center">
      You are about to apply for admission to Class XI (ARTS & COMMERCE STREAM) for the academic session 2025-2026.
      <br>
      Please review the required documents before proceeding.
    </p>
    
    <!-- Required Documents Section -->
    <div class="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
      <h3 class="font-semibold text-primary mb-3">Documents Required</h3>
      <p class="text-gray-700 mb-3">You will need to upload the following documents in the documents section:</p>
      
      <ul class="list-disc pl-5 space-y-1 text-gray-700 mb-4">
        <li>Madhyamik Pass Certificate/Mark Sheet</li>
        <li>Admit Card</li>
        <li>Registration Certificate</li>
        <li>Family Income Certificate</li>
        <li>Caste Certificate (if applicable)</li>
        <li>Aadhar Card</li>
        <li>Bank Pass Book</li>
        <li>Passport-size Photo</li>
      </ul>
      
      <p class="text-sm text-gray-600 italic">Please ensure all documents are clear and legible before uploading.</p>
    </div>
    
    <p class="text-gray-600 mb-6 text-sm text-center">
      Click "Next" to proceed with your application.
    </p>

    <!-- Serial Number Display -->
    <p class="text-sm text-gray-500 text-right">Application SL. No: {{ tempSerialNumber }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Temporary serial number (would normally come from backend)
const tempSerialNumber = ref(Math.floor(1000 + Math.random() * 9000));
</script>
