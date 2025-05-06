<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Document Upload</h2>
    <p class="text-gray-700 mb-4">Please upload the following required documents with specified file size limits:</p>
    
    <!-- Add upload progress indicator -->
    <div v-if="isUploading" class="bg-blue-50 border border-blue-200 rounded-md p-3 mb-4">
      <div class="flex items-center">
        <svg class="animate-spin h-5 w-5 text-blue-600 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span class="text-blue-700 font-medium">Uploading documents to secure storage...</span>
      </div>
      <div class="mt-2 w-full bg-blue-100 rounded-full h-2.5">
        <div class="bg-blue-600 h-2.5 rounded-full" :style="{ width: uploadProgress + '%' }"></div>
      </div>
      <div class="text-right text-xs text-blue-700 mt-1">{{ uploadProgress }}%</div>
    </div>

    <div class="space-y-6">
      <div 
        v-for="(doc, index) in documents" 
        :key="index"
        class="p-4 border rounded-lg bg-gray-50"
      >
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 class="font-medium text-gray-800">{{ doc.label }}{{ doc.required ? '*' : '' }}</h3>
            <p class="text-sm text-gray-600">{{ doc.description }}</p>
            <p class="text-xs text-gray-500 mt-1">
              <span class="font-medium">Format:</span> {{ doc.format }} | 
              <span class="font-medium">Size limit:</span> {{ formatSizeLimit(doc.maxSize) }}
            </p>
          </div>
          
          <div class="flex-shrink-0">
            <label 
              :for="'doc-' + doc.id" 
              class="cursor-pointer inline-block px-4 py-2 bg-primary hover:bg-blue-700 text-white rounded-md transition text-center responsive-upload-btn"
            >
              {{ getUploadButtonText(doc.id) }}
            </label>
            <input 
              :id="'doc-' + doc.id"
              type="file" 
              class="hidden"
              :accept="doc.acceptTypes"
              @change="uploadDocument($event, doc.id, doc.maxSize)"
            />
          </div>
        </div>

        <!-- Preview Section -->
        <div v-if="uploads[doc.id]" class="mt-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 text-sm text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span class="file-name">{{ uploads[doc.id].name }}</span>
              <span class="text-xs text-gray-500">({{ formatFileSize(uploads[doc.id].size) }})</span>
              <span v-if="uploads[doc.id].url" class="ml-2 text-green-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Stored
              </span>
              <span v-else-if="uploads[doc.id].loading" class="ml-2 text-blue-600">
                <svg class="animate-spin h-4 w-4 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Uploading...
              </span>
            </div>
            <div class="flex items-center gap-2">
              <button 
                @click="previewDocument(doc.id)"
                class="text-blue-500 hover:text-blue-700 text-sm flex items-center gap-1 responsive-action-btn"
                v-if="canPreviewFile(uploads[doc.id])"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Preview
              </button>
              <button 
                @click="removeDocument(doc.id)"
                class="text-red-500 hover:text-red-700 text-sm flex items-center gap-1 responsive-action-btn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Remove
              </button>
            </div>
          </div>
        </div>
        
        <p v-if="uploadErrors[doc.id]" class="text-red-500 text-sm mt-1">
          {{ uploadErrors[doc.id] }}
        </p>
      </div>
    </div>
    
    <p class="mt-4 text-sm text-gray-600">* Required documents</p>
    
    <div v-if="showPreviewModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        <div class="p-4 border-b flex justify-between items-center">
          <h3 class="font-medium text-lg">Document Preview</h3>
          <button @click="showPreviewModal = false" class="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="p-4 flex-1 overflow-auto">
          <div v-if="currentPreviewType === 'image'" class="flex justify-center">
            <img :src="currentPreviewUrl" class="max-h-[70vh] object-contain" />
          </div>
          
          <div v-else-if="currentPreviewType === 'pdf'" class="flex flex-col items-center h-full">
            <iframe 
              :src="currentPreviewUrl" 
              class="w-full h-[70vh]" 
              type="application/pdf"
            ></iframe>
          </div>
        </div>
        <div class="p-4 border-t flex justify-end gap-2">
          <button 
            @click="showPreviewModal = false" 
            class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition responsive-modal-btn"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, watch, onUnmounted } from 'vue';

const props = defineProps({
  formData: {
    type: Object,
    required: true
  },
  errors: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits(['update-form', 'validation-status']);

// Track uploaded documents
const uploads = reactive({});
const previewUrls = reactive({});
const uploadErrors = reactive({});

// Preview modal state
const showPreviewModal = ref(false);
const currentPreviewUrl = ref('');
const currentPreviewType = ref(null);

// Upload progress state
const isUploading = ref(false);
const uploadProgress = ref(0);

// List of required documents
const documents = [
  {
    id: 'markSheet',
    label: 'Madhyamik Pass Certificate/Mark Sheet',
    description: 'Upload a clear scan or photo of your Madhyamik certificate',
    required: true,
    format: 'PDF',
    acceptTypes: '.pdf',
    maxSize: 2 * 1024 * 1024 // 2MB
  },
  {
    id: 'admitCard',
    label: 'Admit Card',
    description: 'Upload your Madhyamik exam admit card',
    required: true,
    format: 'PDF/JPEG',
    acceptTypes: '.pdf,.jpg,.jpeg,.png',
    maxSize: 2 * 1024 * 1024 // 2MB
  },
  {
    id: 'registrationCert',
    label: 'Registration Certificate',
    description: 'Upload your registration certificate',
    required: true,
    format: 'PDF',
    acceptTypes: '.pdf',
    maxSize: 2 * 1024 * 1024 // 2MB
  },
  {
    id: 'incomeCert',
    label: 'Family Income Certificate',
    description: 'Upload family income certificate issued by appropriate authority',
    required: true,
    format: 'PDF/JPEG',
    acceptTypes: '.pdf,.jpg,.jpeg,.png',
    maxSize: 2 * 1024 * 1024 // 2MB
  },
  {
    id: 'casteCert',
    label: 'Caste Certificate',
    description: 'Upload if applicable (SC/ST/OBC)',
    required: false,
    format: 'PDF/JPEG',
    acceptTypes: '.pdf,.jpg,.jpeg,.png',
    maxSize: 2 * 1024 * 1024 // 2MB
  },
  {
    id: 'aadharCard',
    label: 'Aadhar Card',
    description: 'Upload a clear copy of your Aadhar card',
    required: true,
    format: 'PDF/JPEG',
    acceptTypes: '.pdf,.jpg,.jpeg,.png',
    maxSize: 1 * 1024 * 1024 // 1MB
  },
  {
    id: 'bankPassbook',
    label: 'Bank Pass Book',
    description: 'Upload the first page of your bank passbook showing account details',
    required: true,
    format: 'PDF/JPEG',
    acceptTypes: '.pdf,.jpg,.jpeg,.png',
    maxSize: 2 * 1024 * 1024 // 2MB
  },
  {
    id: 'photo',
    label: 'Passport-size Photo',
    description: 'Upload your recent passport-size photo with white background',
    required: true,
    format: 'JPEG/PNG',
    acceptTypes: '.jpg,.jpeg,.png',
    maxSize: 1 * 1024 * 1024 // 1MB
  }
];

// Format file size for display
const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' bytes';
  else if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  else return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
};

// Format size limit for display
const formatSizeLimit = (bytes) => {
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
};

// Compute validation status - checks if all required documents are uploaded with no errors
const areRequiredDocumentsUploaded = computed(() => {
  const requiredDocIds = documents.filter(doc => doc.required).map(doc => doc.id);
  const allUploaded = requiredDocIds.every(docId => !!uploads[docId]);
  const noErrors = Object.values(uploadErrors).every(error => !error);
  return allUploaded && noErrors;
});

// Watch for changes in validation status and emit to parent
watch(areRequiredDocumentsUploaded, (isValid) => {
  emit('validation-status', isValid);
});

// File type checking functions
const isImageFile = (file) => {
  if (!file) return false;
  const imageTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  return imageTypes.includes(file.type);
};

const isPdfFile = (file) => {
  if (!file) return false;
  return file.type === 'application/pdf';
};

const canPreviewFile = (file) => {
  return isImageFile(file) || isPdfFile(file);
};

// Get appropriate button text based on upload status
const getUploadButtonText = (docId) => {
  return uploads[docId] ? 'Change File' : 'Upload File';
};

// Handle document upload
const uploadDocument = async (event, docId, maxSize) => {
  const file = event.target.files[0];
  if (!file) return;
  
  // Clear previous error
  uploadErrors[docId] = null;
  
  // Validate file type
  if (!isImageFile(file) && !isPdfFile(file)) {
    uploadErrors[docId] = 'Please upload a PDF, JPG, or PNG file';
    return;
  }
  
  // Validate file size
  if (file.size > maxSize) {
    uploadErrors[docId] = `File size exceeds limit of ${formatSizeLimit(maxSize)}`;
    return;
  }
  
  try {
    // Show loading state
    uploads[docId] = { name: file.name, size: file.size, type: file.type, loading: true };
    isUploading.value = true;
    uploadProgress.value = 10; // Start progress indicator
    
    // Convert file to base64 for sending to API
    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);
    
    fileReader.onload = async () => {
      const base64File = fileReader.result;
      uploadProgress.value = 30; // Update progress
      
      // Upload file to Supabase Storage via API
      const { success, url, fileName, originalName } = await $fetch('/api/upload-document', {
        method: 'POST',
        body: {
          file: base64File,
          email: props.formData.email,
          documentType: docId
        }
      });
      
      uploadProgress.value = 90; // Almost complete
      
      if (success) {
        // Update local state with file info and storage URL
        uploads[docId] = {
          name: originalName || file.name,
          size: file.size,
          type: file.type,
          url: url,
          storageFileName: fileName
        };
        
        // Create URL for preview
        if (previewUrls[docId]) {
          URL.revokeObjectURL(previewUrls[docId]); // Clean up previous URL
        }
        previewUrls[docId] = URL.createObjectURL(file);
        
        // Update parent form data with both file metadata and storage URL
        emit('update-form', `documents.${docId}`, {
          name: file.name,
          size: file.size,
          type: file.type,
          url: url,
          storageFileName: fileName
        });
        
        // Update validation status
        emit('validation-status', areRequiredDocumentsUploaded.value);
        
        // Complete progress
        uploadProgress.value = 100;
        setTimeout(() => {
          isUploading.value = false;
        }, 500);
      } else {
        uploadErrors[docId] = 'Failed to upload file. Please try again.';
        uploads[docId] = null;
        isUploading.value = false;
      }
    };
    
    fileReader.onerror = (error) => {
      console.error('Error reading file:', error);
      uploadErrors[docId] = 'Error reading file. Please try again.';
      uploads[docId] = null;
      isUploading.value = false;
    };
  } catch (error) {
    console.error('Error uploading document:', error);
    uploadErrors[docId] = 'Upload failed. Please try again.';
    uploads[docId] = null;
    isUploading.value = false;
  }
};

// Preview document - Modified to handle both local files and remote URLs
const previewDocument = (docId) => {
  const file = uploads[docId];
  if (!file) return;
  
  if (file.url) {
    // For files from Supabase Storage, use the stored URL
    currentPreviewUrl.value = file.url;
    currentPreviewType.value = file.type.includes('image') ? 'image' : 'pdf';
  } else if (previewUrls[docId]) {
    // For newly uploaded files, use the local object URL
    currentPreviewUrl.value = previewUrls[docId];
    currentPreviewType.value = isImageFile(file) ? 'image' : 'pdf';
  }
  
  showPreviewModal.value = true;
};

// Remove document
const removeDocument = (docId) => {
  // Clean up URL
  if (previewUrls[docId]) {
    URL.revokeObjectURL(previewUrls[docId]);
    delete previewUrls[docId];
  }
  
  // Remove from uploads
  uploads[docId] = null;
  
  // Clear any errors
  uploadErrors[docId] = null;
  
  // Update parent form data
  emit('update-form', `documents.${docId}`, null);
  
  // Update validation status
  emit('validation-status', areRequiredDocumentsUploaded.value);
};

// Clean up URLs when component is unmounted
onUnmounted(() => {
  Object.values(previewUrls).forEach(url => {
    if (url) URL.revokeObjectURL(url);
  });
});

// Sync with parent data on mount
onMounted(() => {
  if (props.formData.documents) {
    Object.keys(props.formData.documents).forEach(key => {
      if (props.formData.documents[key]) {
        const doc = props.formData.documents[key];
        
        // Handle both File objects and stored document metadata
        if (doc instanceof File) {
          uploads[key] = doc;
          previewUrls[key] = URL.createObjectURL(doc);
        } else if (doc.url) {
          // This is a previously uploaded document with storage URL
          uploads[key] = doc;
          // Don't need to create preview URL as we'll use doc.url directly
        }
      }
    });
  }
  
  // Initial validation status
  emit('validation-status', areRequiredDocumentsUploaded.value);
});
</script>

<style scoped>
/* Responsive button styles */
.responsive-upload-btn {
  min-width: 100px;
  white-space: nowrap;
}

.responsive-action-btn {
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  white-space: nowrap;
}

.responsive-modal-btn {
  min-width: 80px;
}

.file-name {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .responsive-upload-btn {
    width: 100%;
    display: block;
  }
  
  .file-name {
    max-width: 150px;
  }
}

@media (max-width: 640px) {
  .responsive-action-btn {
    padding: 0.25rem;
  }
  
  .file-name {
    max-width: 120px;
  }
}

@media (max-width: 480px) {
  .responsive-action-btn {
    font-size: 0.75rem;
  }
  
  .file-name {
    max-width: 80px;
  }
  
  /* Stack buttons on small screens */
  div.flex.items-center.gap-2 {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .responsive-modal-btn {
    width: 100%;
  }
}
</style>
