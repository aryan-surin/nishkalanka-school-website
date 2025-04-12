<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Document Upload</h2>
    <p class="text-gray-700 mb-4">Please upload the following required documents (PDF, JPG, or PNG format only):</p>
    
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
          </div>
          
          <div class="flex-shrink-0">
            <label 
              :for="'doc-' + doc.id" 
              class="cursor-pointer inline-block px-4 py-2 bg-primary hover:bg-blue-700 text-white rounded-md transition"
            >
              {{ getUploadButtonText(doc.id) }}
            </label>
            <input 
              :id="'doc-' + doc.id"
              type="file" 
              class="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              @change="uploadDocument($event, doc.id)"
            />
          </div>
        </div>

        <!-- Preview Section -->
        <div v-if="uploads[doc.id]" class="mt-3">
          <div class="flex items-center gap-2 text-sm text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>{{ uploads[doc.id].name }}</span>
            <button 
              @click="removeDocument(doc.id)"
              class="ml-2 text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        </div>
        
        <p v-if="errors['documents.' + doc.id]" class="text-red-500 text-sm mt-1">
          {{ errors['documents.' + doc.id] }}
        </p>
      </div>
    </div>
    
    <p class="mt-4 text-sm text-gray-600">* Required documents</p>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';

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

const emit = defineEmits(['update-form']);

// Track uploaded documents
const uploads = reactive({});

// List of required documents
const documents = [
  {
    id: 'markSheet',
    label: 'Madhyamik Pass Certificate/Mark Sheet',
    description: 'Upload a clear scan or photo of your Madhyamik certificate',
    required: true
  },
  {
    id: 'admitCard',
    label: 'Admit Card',
    description: 'Upload your Madhyamik exam admit card',
    required: true
  },
  {
    id: 'registrationCert',
    label: 'Registration Certificate',
    description: 'Upload your registration certificate',
    required: true
  },
  {
    id: 'incomeCert',
    label: 'Family Income Certificate',
    description: 'Upload family income certificate issued by appropriate authority',
    required: true
  },
  {
    id: 'casteCert',
    label: 'Caste Certificate',
    description: 'Upload if applicable (SC/ST/OBC)',
    required: false
  },
  {
    id: 'aadharCard',
    label: 'Aadhar Card',
    description: 'Upload a clear copy of your Aadhar card',
    required: true
  },
  {
    id: 'bankPassbook',
    label: 'Bank Pass Book',
    description: 'Upload the first page of your bank passbook showing account details',
    required: true
  }
];

// Get appropriate button text based on upload status
const getUploadButtonText = (docId) => {
  return uploads[docId] ? 'Change File' : 'Upload File';
};

// Handle document upload
const uploadDocument = (event, docId) => {
  const file = event.target.files[0];
  if (!file) return;
  
  // In a real app, you might want to validate file type/size here
  
  // Update local state
  uploads[docId] = file;
  
  // Update parent form data
  emit('update-form', `documents.${docId}`, file);
};

// Remove document
const removeDocument = (docId) => {
  uploads[docId] = null;
  emit('update-form', `documents.${docId}`, null);
};

// Sync with parent data on mount
onMounted(() => {
  if (props.formData.documents) {
    Object.keys(props.formData.documents).forEach(key => {
      if (props.formData.documents[key]) {
        uploads[key] = props.formData.documents[key];
      }
    });
  }
});
</script>
