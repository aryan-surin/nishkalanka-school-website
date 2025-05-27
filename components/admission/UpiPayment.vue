<template>
  <div class="upi-payment-container p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-semibold text-gray-800 mb-6 text-center">Scan and Pay</h2>
    
    <div class="qr-code-container mb-6 text-center">
      <img src="/images/nishkaQR.jpg" alt="UPI QR Code" class="mx-auto w-64 h-64 object-contain border rounded-md" />
      <p class="text-sm text-gray-600 mt-2">Scan the QR code using your preferred UPI app.</p>
      <p class="text-sm text-gray-700 font-medium mt-1">UPI ID: fr.columbar613@federal</p>
      <p class="text-sm text-gray-700 font-medium">Name: COLUMBAR TOPPO</p>
    </div>

    <div class="mb-6">
      <label for="paymentScreenshot" class="block text-sm font-medium text-gray-700 mb-1">Upload Payment Screenshot*</label>

      <!-- Case 1: A file is selected (either from draft or newly chosen) -->
      <div v-if="selectedFileProof?.name">
        <div class="p-3 border rounded-md bg-gray-50 mb-2">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-700 truncate max-w-[150px] sm:max-w-xs" :title="selectedFileProof.name">{{ selectedFileProof.name }}</p>
              <p v-if="selectedFileProof.size" class="text-xs text-gray-500">{{ (selectedFileProof.size / 1024).toFixed(1) }} KB</p>
            </div>
            <div class="flex-shrink-0">
              <button v-if="previewImageUrl" @click="openImagePreviewModal" class="text-sm text-blue-600 hover:text-blue-800 mr-2">Preview</button>
              <button @click="triggerFileInput" class="text-sm text-green-600 hover:text-green-800 mr-2">
                {{ selectedFileProof.url && !currentFileObject ? 'Change' : 'Re-select' }}
              </button>
              <button @click="removePaymentProof" class="text-sm text-red-600 hover:text-red-800">Remove</button>
            </div>
          </div>
          <!-- Inline preview for newly selected file before upload -->
          <img v-if="currentFileObject && previewImageUrl && previewImageUrl.startsWith('blob:')" :src="previewImageUrl" alt="Preview" class="mt-2 max-h-48 rounded-md border"/>
        </div>
      </div>
      
      <!-- File input: always present but visually hidden, triggered by button -->
      <input 
        type="file" 
        id="paymentScreenshot"
        ref="fileInputRef" 
        @change="handleFileChange"
        accept="image/jpeg, image/png, image/jpg"
        class="hidden"
        :disabled="isUploading"
      />
      <!-- Button to trigger file input if no file is yet selected -->
      <button 
        v-if="!selectedFileProof?.name" 
        @click="triggerFileInput"
        class="w-full text-sm text-gray-700 p-2 border border-gray-300 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        :disabled="isUploading"
      >
        Click to select screenshot
      </button>
      
      <p v-if="fileError" class="text-red-500 text-xs mt-1">{{ fileError }}</p>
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
      :disabled="!canSubmit"
      class="w-full bg-primary hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {{ isUploading ? 'Submitting...' : (currentFileObject ? 'Submit New Proof' : (selectedFileProof?.url ? 'Confirm Existing Proof' : 'Submit Payment Proof')) }}
    </button>

    <p class="text-xs text-gray-500 mt-4 text-center">
      After submitting, your application status will be updated upon verification. You will receive an email confirmation.
    </p>

    <!-- Simple Modal for Preview -->
    <div v-if="showImagePreviewModal" class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" @click.self="closeImagePreviewModal">
      <div class="bg-white p-4 rounded-lg shadow-xl max-w-xl w-full max-h-[90vh] overflow-auto">
        <img :src="previewImageUrl" alt="Payment Screenshot Preview" class="max-w-full h-auto max-h-[75vh] rounded-md mx-auto block"/>
        <button @click="closeImagePreviewModal" class="mt-4 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded w-full sm:w-auto">Close</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch, onUnmounted } from 'vue';

const props = defineProps({
  formData: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['update-form', 'upload-error']);

const selectedFileProof = ref(null); // Stores { name, size, type, url, storagePath }
const currentFileObject = ref(null); // Stores the File object for new selection
const isUploading = ref(false);
const fileError = ref('');
const previewImageUrl = ref('');
const fileInputRef = ref(null);
const showImagePreviewModal = ref(false);

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

onMounted(() => {
  if (props.formData.paymentProof && props.formData.paymentProof.url) {
    selectedFileProof.value = { ...props.formData.paymentProof };
    previewImageUrl.value = props.formData.paymentProof.url;
  }
});

const handleFileChange = (event) => {
  const file = event.target.files[0];
  fileError.value = '';
  // Keep existing previewImageUrl if user cancels file dialog after a draft was loaded
  // Only clear blob URLs
  if (previewImageUrl.value && previewImageUrl.value.startsWith('blob:')) {
      URL.revokeObjectURL(previewImageUrl.value);
      previewImageUrl.value = '';
  }


  if (!file) {
    currentFileObject.value = null;
    // If a draft proof was loaded, restore its preview
    if (selectedFileProof.value?.url && !selectedFileProof.value.name.includes(undefined)) { // Check if it was a valid draft
         previewImageUrl.value = selectedFileProof.value.url;
    } else { // No valid draft or new file, clear selection
        selectedFileProof.value = null; // Clear if the selection was only for a new file
    }
    return;
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
  if (!allowedTypes.includes(file.type)) {
    fileError.value = 'Invalid file type. Please upload a JPG, JPEG, or PNG image.';
    currentFileObject.value = null;
    if (fileInputRef.value) fileInputRef.value.value = null; // Clear file input
    // Restore draft preview if one existed
    if (props.formData.paymentProof && props.formData.paymentProof.url) {
        previewImageUrl.value = props.formData.paymentProof.url;
    }
    return;
  }

  if (file.size > MAX_FILE_SIZE) {
    fileError.value = `File is too large. Maximum size is ${MAX_FILE_SIZE / (1024 * 1024)}MB.`;
    currentFileObject.value = null;
    if (fileInputRef.value) fileInputRef.value.value = null;
    if (props.formData.paymentProof && props.formData.paymentProof.url) {
        previewImageUrl.value = props.formData.paymentProof.url;
    }
    return;
  }
  
  currentFileObject.value = file;
  selectedFileProof.value = { 
    name: file.name, 
    size: file.size, 
    type: file.type 
    // url and storagePath will be added after successful upload
  };
  previewImageUrl.value = URL.createObjectURL(file);
};

const submitPaymentProof = async () => {
  if (!selectedFileProof.value?.name && !currentFileObject.value) { // Adjusted condition
    fileError.value = 'Please select or confirm a payment screenshot.';
    return;
  }
  if (fileError.value && currentFileObject.value) { // Only block submit if error is for a new file
      fileError.value = 'Please correct the file selection.';
      return;
  }

  isUploading.value = true;
  
  try {
    if (currentFileObject.value) { 
      const fileReader = new FileReader();
      const base64Promise = new Promise((resolve, reject) => {
        fileReader.onload = () => resolve(fileReader.result);
        fileReader.onerror = (error) => reject(error);
        fileReader.readAsDataURL(currentFileObject.value);
      });
      const base64File = await base64Promise;
      
      const response = await $fetch('/api/upload-payment-proof', {
        method: 'POST',
        body: {
          file: base64File,
          email: props.formData.email,
          fileName: currentFileObject.value.name
        }
      });
      
      if (response.success && response.url) {
        const proofData = {
          fileName: currentFileObject.value.name,
          fileSize: currentFileObject.value.size,
          fileType: currentFileObject.value.type,
          url: response.url,
          storagePath: response.fileName, 
          uploadedAt: new Date().toISOString()
        };
        selectedFileProof.value = proofData;
        if (previewImageUrl.value && previewImageUrl.value.startsWith('blob:')) {
            URL.revokeObjectURL(previewImageUrl.value); // Clean up old blob
        }
        previewImageUrl.value = response.url; 
        currentFileObject.value = null; 
        if (fileInputRef.value) fileInputRef.value.value = null;
        emit('update-form', 'paymentProof', proofData);
      } else {
        fileError.value = `Upload failed: ${response.message || 'Unknown error'}`;
        emit('upload-error', { message: response.message || 'Upload failed', details: response.details });
      }
    } else if (selectedFileProof.value?.url) { 
      // This means a draft file was present and user didn't change it.
      // We can re-emit its data to confirm selection or assume parent already has it.
      // For consistency, let's emit it.
      emit('update-form', 'paymentProof', selectedFileProof.value);
    }
  } catch (error) {
    console.error('Error submitting payment proof:', error);
    fileError.value = 'Failed to submit payment screenshot. Please try again.';
    emit('upload-error', { message: 'Failed to submit payment screenshot. Please try again.', details: error });
  } finally {
    isUploading.value = false;
  }
};

const removePaymentProof = () => {
  if (previewImageUrl.value && previewImageUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(previewImageUrl.value);
  }
  selectedFileProof.value = null;
  currentFileObject.value = null;
  previewImageUrl.value = '';
  fileError.value = '';
  if (fileInputRef.value) {
    fileInputRef.value.value = null; 
  }
  emit('update-form', 'paymentProof', null); 
};

const triggerFileInput = () => {
  fileError.value = ''; // Clear error when user tries to select a new file
  if (fileInputRef.value) {
    fileInputRef.value.click();
  }
};

const openImagePreviewModal = () => {
  if (previewImageUrl.value) {
    showImagePreviewModal.value = true;
  }
};
const closeImagePreviewModal = () => {
  showImagePreviewModal.value = false;
};

const canSubmit = computed(() => {
  // Can submit if a valid proof is selected (either from draft or new file) AND no errors for new file AND not uploading
  const hasValidSelection = selectedFileProof.value?.name && 
                           (selectedFileProof.value.url || currentFileObject.value);
  const noErrorForNewFile = currentFileObject.value ? !fileError.value : true; // Only consider fileError if it's for a new file

  return hasValidSelection && noErrorForNewFile && !isUploading.value;
});

watch(previewImageUrl, (newUrl, oldUrl) => {
  if (oldUrl && oldUrl.startsWith('blob:')) {
    // Check if the new URL is the same blob; if so, don't revoke
    if (newUrl !== oldUrl) {
        URL.revokeObjectURL(oldUrl);
    }
  }
});

onUnmounted(() => {
  if (previewImageUrl.value && previewImageUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(previewImageUrl.value);
  }
});

</script>

<style scoped>
.upi-payment-container {
  max-width: 500px;
  margin: 2rem auto;
}
/* Ensure visibility for screen readers if class="hidden" is used extensively */
.hidden {
  /* Consider using 'position: absolute; left: -9999px;' for accessibility if needed */
  display: none;
}
</style>
