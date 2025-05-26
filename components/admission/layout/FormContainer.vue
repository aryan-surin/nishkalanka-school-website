<template>
  <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
    <!-- Steps navigation -->
    <application-steps :steps="steps" :current-step="currentStep" />
    
    <!-- Form content -->
    <div class="mb-8">
      <!-- Step 1: Personal Information -->
      <div v-show="currentStep === 0">
        <personal-info-form
          :form-data="formData"
          :errors="formErrors"
          @update-form="updateFormField"
          @validation-status="updateStepValidity(0, $event)"
        />
      </div>
      
      <!-- Step 2: Academic Information -->
      <div v-show="currentStep === 1">
        <academic-info-form
          :form-data="formData"
          :errors="formErrors"
          @update-form="updateFormField"
          @validation-status="updateStepValidity(1, $event)"
        />
      </div>
      
      <!-- Step 3: Parent Information -->
      <div v-show="currentStep === 2">
        <parent-info-form
          :form-data="formData"
          :errors="formErrors"
          @update-form="updateFormField"
          @validation-status="updateStepValidity(2, $event)"
        />
      </div>
      
      <!-- Step 4: Document Upload -->
      <div v-show="currentStep === 3">
        <document-upload-form
          :form-data="formData"
          :errors="formErrors"
          @update-form="updateFormField"
          @validation-status="updateStepValidity(3, $event)"
        />
      </div>
      
      <!-- Step 5: Review & Submit -->
      <div v-show="currentStep === 4">
        <div>
          <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Review Your Application</h2>
          <p class="text-gray-700 mb-6">Please review all information before final submission. Once submitted, you won't be able to make changes.</p>
          
          <!-- Review sections -->
          <div class="space-y-6 mb-6">
            <!-- Personal Information -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="font-semibold text-lg text-primary mb-2">Personal Information</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                <div><span class="font-medium">Name:</span> {{ formData.fullName || 'Not provided' }}</div>
                <div><span class="font-medium">Date of Birth:</span> {{ formData.dob || 'Not provided' }}</div>
                <div><span class="font-medium">Gender:</span> {{ formData.gender || 'Not provided' }}</div>
                <div><span class="font-medium">Category:</span> {{ formData.category || 'Not provided' }}</div>
                <div><span class="font-medium">Religion:</span> {{ formData.religion || 'Not provided' }}</div>
                <div><span class="font-medium">Aadhar Number:</span> {{ formData.aadharNo || 'Not provided' }}</div>
                <div><span class="font-medium">Student Mobile:</span> {{ formData.studentMobile || 'Not provided' }}</div>
                <div><span class="font-medium">Email:</span> {{ formData.email || 'Not provided' }}</div>
              </div>
            </div>
            
            <!-- Academic Information -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="font-semibold text-lg text-primary mb-2">Academic Information</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                <div><span class="font-medium">Previous School:</span> {{ formData.prevSchool || 'Not provided' }}</div>
                <div><span class="font-medium">Board:</span> {{ formData.board || 'Not provided' }}</div>
                <div><span class="font-medium">Passing Year:</span> {{ formData.passingYear || 'Not provided' }}</div>
                <div><span class="font-medium">Roll Number:</span> {{ formData.rollNumber || 'Not provided' }}</div>
                <div><span class="font-medium">Percentage:</span> {{ formData.percentage || 'Not provided' }}</div>
                <div><span class="font-medium">Stream:</span> {{ formData.stream || 'Not provided' }}</div>
              </div>
            </div>
            
            <!-- Parent Information -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="font-semibold text-lg text-primary mb-2">Parent Information</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                <div><span class="font-medium">Father's Name:</span> {{ formData.fatherName || 'Not provided' }}</div>
                <div><span class="font-medium">Father's Occupation:</span> {{ formData.fatherOccupation || 'Not provided' }}</div>
                <div><span class="font-medium">Mother's Name:</span> {{ formData.motherName || 'Not provided' }}</div>
                <div><span class="font-medium">Mother's Occupation:</span> {{ formData.motherOccupation || 'Not provided' }}</div>
                <div><span class="font-medium">Annual Income:</span> {{ formData.annualIncome || 'Not provided' }}</div>
                <div><span class="font-medium">Parent Mobile:</span> {{ formData.parentMobile || 'Not provided' }}</div>
              </div>
              <div class="mt-2">
                <div><span class="font-medium">Address:</span> {{ formData.address || 'Not provided' }}</div>
              </div>
            </div>
            
            <!-- Documents -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="font-semibold text-lg text-primary mb-2">Uploaded Documents</h3>
              <ul class="space-y-1">
                <li v-for="(doc, type) in formData.documents" :key="type" >
                  <span v-if="doc" class="font-medium">{{ getDocumentDisplayName(type) }}:</span> {{ doc.name }}
                </li>
              </ul>
              <div v-if="!hasUploadedDocuments" class="text-gray-500">No documents uploaded</div>
            </div>
          </div>
          
          <!-- Consent checkboxes -->
          <div class="space-y-4 mb-6">
            <div class="flex items-start">
              <div class="flex items-center h-5">
                <input 
                  id="terms" 
                  type="checkbox" 
                  v-model="consentTerms"
                  class="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
              </div>
              <div class="ml-3 text-sm">
                <label for="terms" class="font-medium text-gray-700">I agree to the terms and conditions</label>
                <p class="text-gray-500">I acknowledge that all information provided is accurate and complete.</p>
              </div>
            </div>
            
            <div class="flex items-start">
              <div class="flex items-center h-5">
                <input 
                  id="dataConsent" 
                  type="checkbox" 
                  v-model="consentData"
                  class="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
              </div>
              <div class="ml-3 text-sm">
                <label for="dataConsent" class="font-medium text-gray-700">Data consent</label>
                <p class="text-gray-500">I consent to the collection and processing of my personal data for admission purposes.</p>
              </div>
            </div>
          </div>
          
          <!-- Submission button -->
          <button
            @click="submitApplication"
            class="w-full py-3 bg-primary text-white font-medium rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            :disabled="!canSubmit || isSubmitting"
          >
            <span v-if="isSubmitting" class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Submitting...
            </span>
            <span v-else>Submit Application</span>
          </button>
        </div>
      </div>
    </div>
    
    <!-- Navigation buttons -->
    <div class="flex justify-between" v-if="currentStep !== 4 || !isSubmitted">
      <button
        v-if="currentStep > 0"
        @click="prevStep"
        class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition"
      >
        Previous
      </button>
      <div v-else></div>
      
      <button
        v-if="currentStep < steps.length - 1"
        @click="nextStep"
        class="px-4 py-2 bg-primary hover:bg-blue-700 text-white font-medium rounded-md disabled:bg-gray-400 disabled:cursor-not-allowed transition"
        :disabled="!isStepValid(currentStep)"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, defineProps, defineEmits, onMounted } from 'vue';
import ApplicationSteps from './ApplicationSteps.vue';
import PersonalInfoForm from '../forms/PersonalInfoForm.vue';
import AcademicInfoForm from '../forms/AcademicInfoForm.vue';
import ParentInfoForm from '../forms/ParentInfoForm.vue';
import DocumentUploadForm from '../forms/DocumentUploadForm.vue';

const props = defineProps({
  email: {
    type: String,
    required: true
  },
  draftData: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['form-updated', 'saving-status', 'submission-complete']);

// Step configuration
const steps = [
  { label: 'Personal Info' },
  { label: 'Academic Info' },
  { label: 'Parent Info' },
  { label: 'Documents' },
  { label: 'Review & Submit' }
];

// Form state
const currentStep = ref(0);
const isSubmitting = ref(false);
const isSubmitted = ref(false);
const stepValidityState = reactive({
  0: false, // Personal Info
  1: false, // Academic Info
  2: false, // Parent Info
  3: false, // Documents
  4: true  // Review (valid by default)
});

// Form data and errors
const formData = reactive({
  email: props.email,
  fullName: '',
  dob: '',
  gender: '',
  category: '',
  religion: '',
  aadharNo: '',
  studentMobile: '',
  prevSchool: '',
  board: '',
  passingYear: '',
  rollNumber: '',
  percentage: '',
  stream: '',
  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  annualIncome: '',
  parentMobile: '',
  address: '',
  documents: {}
});

const formErrors = reactive({});

// Consent flags
const consentTerms = ref(false);
const consentData = ref(false);

// Computed properties
const canSubmit = computed(() => {
  return Object.values(stepValidityState).every(valid => valid) && consentTerms.value && consentData.value;
});

const hasUploadedDocuments = computed(() => {
  if (!formData.documents) return false;
  return Object.values(formData.documents).some(doc => !!doc);
});

// Methods
const updateFormField = (field, value) => {
  // Handle nested properties with dot notation (e.g., "documents.markSheet")
  if (field.includes('.')) {
    const [parent, child] = field.split('.');
    if (!formData[parent]) {
      formData[parent] = {};
    }
    formData[parent][child] = value;
  } else {
    formData[field] = value;
  }
  
  // Emit form update event to parent
  emit('form-updated', formData);
};

const updateStepValidity = (step, isValid) => {
  stepValidityState[step] = isValid;
};

const isStepValid = (step) => {
  return stepValidityState[step];
};

const nextStep = () => {
  if (currentStep.value < steps.length - 1 && stepValidityState[currentStep.value]) {
    currentStep.value++;
  }
};

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
  }
};

const goBackToForm = (stepIndex) => {
  if (stepIndex >= 0 && stepIndex < steps.length) {
    currentStep.value = stepIndex;
  }
};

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

const submitApplication = async () => {
  if (!canSubmit.value || isSubmitting.value) return;
  
  try {
    isSubmitting.value = true;
    emit('saving-status', 'Submitting your application...');
    
    // Submit the application to the server
    const response = await $fetch('/api/application-submit', {
      method: 'POST',
      body: {
        email: formData.email,
        formData
      }
    });
    
    console.log('Application submission response:', response);
    
    if (response.success) {
      isSubmitted.value = true;
      emit('saving-status', 'Application submitted successfully!', false);
      emit('submission-complete', response);
    } else {
      emit('saving-status', `Failed to submit application: ${response.message}`, true);
    }
  } catch (error) {
    console.error('Error submitting application:', error);
    emit('saving-status', 'Failed to submit application. Please try again.', true);
  } finally {
    isSubmitting.value = false;
  }
};

// Initialize form data from draft if available
onMounted(() => {
  if (props.draftData) {
    console.log('Loading form from draft data');
    
    const draftFormData = props.draftData.form_data || {};
    
    // Apply draft data to the form
    for (const key in draftFormData) {
      if (key === 'email') continue; // Don't override the email from props
      
      if (key === 'documents') {
        formData.documents = { ...draftFormData.documents };
      } else {
        formData[key] = draftFormData[key];
      }
    }
  }
  
  // Always ensure email is set correctly
  formData.email = props.email;
});

// Expose methods to parent
defineExpose({
  goBackToForm,
  currentStep
});
</script>

<style scoped>
/* Add any component-specific styles here */
</style>
