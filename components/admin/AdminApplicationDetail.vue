<template>
  <div>
    <div v-if="!application" class="text-center py-8">
      <p>No application selected</p>
    </div>
    
    <div v-else>
      <!-- Application Header -->
      <div class="flex justify-between items-center mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">
            {{ application.form_data?.fullName || 'Unnamed Applicant' }}
          </h2>
          <p class="text-gray-500">
            {{ application.email }} | 
            Reference: {{ application.applicationReference || 'N/A' }}
          </p>
        </div>
        
        <div>
          <span :class="getStatusClass(application.is_submitted)">
            {{ application.is_submitted ? 'Submitted' : 'Draft' }}
          </span>
        </div>
      </div>
      
      <!-- Application Timeline -->
      <div class="mb-8 border-l-2 border-gray-200 pl-4">
        <div class="flex items-baseline mb-2">
          <div class="w-3 h-3 rounded-full bg-blue-500 -ml-[7px]"></div>
          <div class="ml-2">
            <p class="text-sm text-gray-500">Created</p>
            <p class="font-medium">{{ formatDate(application.created_at) }}</p>
          </div>
        </div>
        
        <div v-if="application.updated_at && application.updated_at !== application.created_at" class="flex items-baseline mb-2">
          <div class="w-3 h-3 rounded-full bg-yellow-500 -ml-[7px]"></div>
          <div class="ml-2">
            <p class="text-sm text-gray-500">Updated</p>
            <p class="font-medium">{{ formatDate(application.updated_at) }}</p>
          </div>
        </div>
        
        <div v-if="application.submitted_at" class="flex items-baseline">
          <div class="w-3 h-3 rounded-full bg-green-500 -ml-[7px]"></div>
          <div class="ml-2">
            <p class="text-sm text-gray-500">Submitted</p>
            <p class="font-medium">{{ formatDate(application.submitted_at) }}</p>
          </div>
        </div>
      </div>
      
      <!-- Tabs Navigation -->
      <div class="border-b border-gray-200 mb-6">
        <nav class="-mb-px flex space-x-8">
          <a
            v-for="(tab, index) in tabs"
            :key="index"
            @click="activeTab = tab.id"
            :class="[
              activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
              'whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm cursor-pointer'
            ]"
          >
            {{ tab.name }}
          </a>
        </nav>
      </div>
      
      <!-- Tab Content -->
      <!-- Personal Information Tab -->
      <div v-if="activeTab === 'personal'" class="space-y-6">
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="font-semibold text-lg text-primary mb-4">Personal Information</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
            <div><span class="font-medium">Full Name:</span> {{ formData?.fullName || 'Not provided' }}</div>
            <div><span class="font-medium">Date of Birth:</span> {{ formData?.dob || 'Not provided' }}</div>
            <div><span class="font-medium">Gender:</span> {{ formData?.gender || 'Not provided' }}</div>
            <div><span class="font-medium">Category:</span> {{ formData?.category || 'Not provided' }}</div>
            <div><span class="font-medium">Religion:</span> {{ formData?.religion || 'Not provided' }}</div>
            <div><span class="font-medium">Aadhar Number:</span> {{ formData?.aadharNo || 'Not provided' }}</div>
            <div><span class="font-medium">Student Mobile:</span> {{ formData?.studentMobile || 'Not provided' }}</div>
            <div><span class="font-medium">Email:</span> {{ formData?.email || 'Not provided' }}</div>
          </div>
        </div>
        
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="font-semibold text-lg text-primary mb-4">Academic Information</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
            <div><span class="font-medium">Previous School:</span> {{ formData?.prevSchool || 'Not provided' }}</div>
            <div><span class="font-medium">Board:</span> {{ formData?.board || 'Not provided' }}</div>
            <div><span class="font-medium">Passing Year:</span> {{ formData?.passingYear || 'Not provided' }}</div>
            <div><span class="font-medium">Roll Number:</span> {{ formData?.rollNumber || 'Not provided' }}</div>
            <div><span class="font-medium">Percentage:</span> {{ formData?.percentage || 'Not provided' }}</div>
            <div><span class="font-medium">Stream:</span> {{ formData?.stream || 'Not provided' }}</div>
          </div>
        </div>
        
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="font-semibold text-lg text-primary mb-4">Parent Information</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
            <div><span class="font-medium">Father's Name:</span> {{ formData?.fatherName || 'Not provided' }}</div>
            <div><span class="font-medium">Father's Occupation:</span> {{ formData?.fatherOccupation || 'Not provided' }}</div>
            <div><span class="font-medium">Mother's Name:</span> {{ formData?.motherName || 'Not provided' }}</div>
            <div><span class="font-medium">Mother's Occupation:</span> {{ formData?.motherOccupation || 'Not provided' }}</div>
            <div><span class="font-medium">Annual Income:</span> {{ formData?.annualIncome || 'Not provided' }}</div>
            <div><span class="font-medium">Parent Mobile:</span> {{ formData?.parentMobile || 'Not provided' }}</div>
            <div class="col-span-2"><span class="font-medium">Address:</span> {{ formData?.address || 'Not provided' }}</div>
          </div>
        </div>
      </div>
      
      <!-- Documents Tab -->
      <div v-if="activeTab === 'documents'" class="space-y-6">
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="font-semibold text-lg text-primary mb-4">Uploaded Documents</h3>
          <div v-if="!hasDocuments" class="text-gray-500">
            No documents have been uploaded.
          </div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="(doc, type) in formData.documents" :key="type" class="border rounded-lg p-3">
              <div v-if="doc" class="flex flex-col">
                <div class="flex justify-between items-center mb-2">
                  <span class="font-medium">{{ getDocumentDisplayName(type) }}</span>
                  <div class="flex space-x-2">
                    <button 
                      @click="viewDocument(doc)"
                      class="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View
                    </button>
                    <a 
                      :href="doc.url"
                      target="_blank"
                      download
                      class="text-green-600 hover:text-green-800 text-sm flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </a>
                  </div>
                </div>
                <span class="text-sm text-gray-500 truncate">{{ doc.name }}</span>
                <span class="text-xs text-gray-400">{{ formatFileSize(doc.size) }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Payment Proof Section -->
        <div v-if="formData?.paymentProof" class="bg-gray-50 p-4 rounded-lg">
          <h3 class="font-semibold text-lg text-primary mb-4">Payment Proof</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
            <div><span class="font-medium">File Name:</span> {{ formData.paymentProof.fileName || 'Not provided' }}</div>
            <div><span class="font-medium">File Size:</span> {{ formatFileSize(formData.paymentProof.fileSize) }}</div>
            <div><span class="font-medium">File Type:</span> {{ formData.paymentProof.fileType || 'Not provided' }}</div>
            <div><span class="font-medium">Payment Mode:</span> {{ formData.paymentProof.paymentMode || 'Not provided' }}</div>
            <div class="col-span-2">
              <button 
                v-if="formData.paymentProof.url"
                @click="viewPaymentProof(formData.paymentProof)"
                class="text-blue-600 hover:text-blue-800 text-sm flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Payment Proof
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Raw Data Tab (For Admin Debugging) -->
      <div v-if="activeTab === 'raw'" class="space-y-4">
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="font-semibold text-lg text-primary mb-4">Raw Application Data</h3>
          <div class="overflow-x-auto">
            <pre class="text-xs bg-gray-800 text-white p-4 rounded">{{ JSON.stringify(application, null, 2) }}</pre>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Document Preview Modal -->
    <div v-if="showDocumentPreview" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        <div class="p-4 border-b flex justify-between items-center">
          <h3 class="font-medium text-lg">Document Preview</h3>
          <button @click="showDocumentPreview = false" class="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="p-4 flex-1 overflow-auto">
          <div v-if="previewType === 'image'" class="flex justify-center">
            <img :src="previewUrl" class="max-h-[70vh] object-contain" alt="Document Preview" />
          </div>
          
          <div v-else-if="previewType === 'pdf'" class="flex flex-col items-center h-full">
            <iframe 
              :src="previewUrl" 
              class="w-full h-[70vh]" 
              type="application/pdf"
            ></iframe>
          </div>
          
          <div v-else class="text-center py-8">
            <p>Preview not available for this file type.</p>
            <a 
              :href="previewUrl" 
              target="_blank" 
              class="mt-4 inline-block px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700"
            >
              Open in New Tab
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  application: {
    type: Object,
    default: null
  }
});

// UI State
const activeTab = ref('personal');
const tabs = [
  { id: 'personal', name: 'Personal Info' },
  { id: 'documents', name: 'Documents' },
  { id: 'raw', name: 'Raw Data' },
];

// Document Preview State
const showDocumentPreview = ref(false);
const previewUrl = ref('');
const previewType = ref(null);

// Computed formData for easier access
const formData = computed(() => props.application?.form_data || {});

// Check if application has documents
const hasDocuments = computed(() => {
  if (!formData.value.documents) return false;
  return Object.values(formData.value.documents).some(doc => !!doc);
});

// Format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

// Format file size
const formatFileSize = (bytes) => {
  if (!bytes || isNaN(bytes)) return 'N/A';
  
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let unitIndex = 0;
  
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  
  return `${size.toFixed(1)} ${units[unitIndex]}`;
};

// Get status class for badges
const getStatusClass = (isSubmitted) => {
  return isSubmitted
    ? 'px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800'
    : 'px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800';
};

// Get document display name
const getDocumentDisplayName = (docType) => {
  const displayNames = {
    markSheet: 'Mark Sheet',
    admitCard: 'Admit Card',
    registrationCert: 'Registration Certificate',
    incomeCert: 'Income Certificate',
    casteCert: 'Caste Certificate',
    aadharCard: 'Aadhar Card',
    bankPassbook: 'Bank Passbook',
    photo: 'Passport Photo'
  };
  
  return displayNames[docType] || docType;
};

// View document
const viewDocument = (doc) => {
  if (!doc || !doc.url) {
    alert('Document preview not available');
    return;
  }
  
  previewUrl.value = doc.url;
  
  // Determine document type based on extension
  const url = doc.url.toLowerCase();
  if (url.endsWith('.pdf')) {
    previewType.value = 'pdf';
  } else if (url.match(/\.(jpe?g|png|gif|bmp|webp)$/i)) {
    previewType.value = 'image';
  } else {
    previewType.value = 'other';
  }
  
  showDocumentPreview.value = true;
};

// View payment proof
const viewPaymentProof = (paymentProof) => {
  if (!paymentProof || !paymentProof.url) {
    alert('Payment proof preview not available');
    return;
  }
  
  previewUrl.value = paymentProof.url;
  
  // Determine document type based on file type
  const fileType = paymentProof.fileType?.toLowerCase() || '';
  
  if (fileType.includes('pdf')) {
    previewType.value = 'pdf';
  } else if (fileType.includes('image') || paymentProof.url.match(/\.(jpe?g|png|gif|bmp|webp)$/i)) {
    previewType.value = 'image';
  } else {
    previewType.value = 'other';
  }
  
  showDocumentPreview.value = true;
};
</script>
