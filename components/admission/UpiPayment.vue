<template>
  <div class="upi-payment-container p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-semibold text-gray-800 mb-6 text-center">Scan and Pay</h2>
    
    <div class="qr-code-container mb-6 text-center">
      <img src="/images/nishkaQR.jpg" alt="UPI QR Code" class="mx-auto w-64 h-64 object-contain border rounded-md" />
      <p class="text-sm text-gray-600 mt-2">Scan the QR code using your preferred UPI app.</p>
      <p class="text-sm text-gray-700 font-medium mt-1">Pay ₹200 for the admission form.</p>
      <p class="text-sm text-gray-700 font-medium mt-1">UPI ID: fr.columbar613@federal</p>
      <p class="text-sm text-gray-700 font-medium">Name: COLUMBAR TOPPO</p>
    </div>

    <div class="mb-6">
      <label for="paymentScreenshot" class="block text-sm font-medium text-gray-700 mb-1">Upload Payment Screenshot*</label>
      <input 
        type="file" 
        id="paymentScreenshot"
        @change="handleFileChange"
        accept="image/jpeg, image/png, image/jpg"
        class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        :disabled="isUploading"
      />
      <p v-if="fileError" class="text-red-500 text-xs mt-1">{{ fileError }}</p>
      <div v-if="selectedFile && !fileError" class="mt-2 text-sm text-gray-600">
        Selected: {{ selectedFile.name }} ({{ (selectedFile.size / 1024).toFixed(1) }} KB)
      </div>
    </div>

    <div v-if="isUploading" class="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md text-blue-700 text-sm">
      <div class="flex items-center">
        <svg class="animate-spin h-5 w-5 text-blue-600 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Uploading screenshot...</span>
      </div>
    </div>
    
    <button 
      @click="submitPaymentProof" 
      :disabled="!selectedFile || isUploading || !!fileError"
      class="w-full bg-primary hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {{ isUploading ? 'Submitting...' : 'Submit Application' }}
    </button>

    <p class="text-xs text-gray-500 mt-4 text-center">
      After submitting, your application status will be updated upon verification. You will receive an email confirmation.
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  formData: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['payment-proof-submitted', 'upload-error']);

const selectedFile = ref(null);
const isUploading = ref(false);
const fileError = ref('');
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

const handleFileChange = (event) => {
  const file = event.target.files[0];
  fileError.value = '';
  if (!file) {
    selectedFile.value = null;
    return;
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
  if (!allowedTypes.includes(file.type)) {
    fileError.value = 'Invalid file type. Please upload a JPG, JPEG, or PNG image.';
    selectedFile.value = null;
    return;
  }

  if (file.size > MAX_FILE_SIZE) {
    fileError.value = `File is too large. Maximum size is ${MAX_FILE_SIZE / (1024 * 1024)}MB.`;
    selectedFile.value = null;
    return;
  }
  
  selectedFile.value = file;
};

const submitPaymentProof = async () => {
  if (!selectedFile.value || fileError.value) return;
  
  try {
    isUploading.value = true;
    
    // Convert file to base64 for API transmission
    const fileReader = new FileReader();
    const base64Promise = new Promise((resolve, reject) => {
      fileReader.onload = () => resolve(fileReader.result);
      fileReader.onerror = (error) => reject(error);
      fileReader.readAsDataURL(selectedFile.value);
    });
    
    const base64File = await base64Promise;
    
    // Upload to Supabase via API
    const response = await $fetch('/api/upload-payment-proof', {
      method: 'POST',
      body: {
        file: base64File,
        email: props.formData.email, // Make sure formData is passed as a prop
        fileName: selectedFile.value.name
      }
    });
    
    if (response.success) {
      // Emit success with storage metadata
      emit('payment-proof-submitted', {
        fileName: selectedFile.value.name,
        fileSize: selectedFile.value.size,
        fileType: selectedFile.value.type,
        url: response.url,
        storagePath: response.fileName, // Assuming API returns 'fileName' as the storage path
        uploadedAt: new Date().toISOString()
      });
    } else {
      console.error('Upload failed:', response.message, response.details);
      fileError.value = `Upload failed: ${response.message || 'Unknown error'}`;
      emit('upload-error', response.message || 'Upload failed');
    }
  } catch (error) {
    console.error('Error uploading payment proof:', error);
    fileError.value = 'Failed to upload payment screenshot. Please try again.';
    emit('upload-error', 'Failed to upload payment screenshot. Please try again.');
  } finally {
    isUploading.value = false;
  }
};
</script>

<style scoped>
.upi-payment-container {
  max-width: 500px;
  margin: 2rem auto;
}
</style>
