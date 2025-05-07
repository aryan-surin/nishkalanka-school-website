<template>
  <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
    <!-- Form Steps Indicator -->
    <div class="mb-8">
      <div class="form-steps-container">
        <template v-for="(step, index) in steps" :key="index">
          <div 
            class="step-item"
            :class="{'opacity-50': currentStep < index}"
          >
            <div 
              class="step-circle"
              :class="currentStep >= index ? 'bg-primary' : 'bg-gray-300'"
            >
              {{ index + 1 }}
            </div>
            <span class="step-label">{{ step.label }}</span>
          </div>
          
          <div 
            v-if="index < steps.length - 1" 
            class="step-connector"
            :class="currentStep > index ? 'bg-primary' : 'bg-gray-300'"
          ></div>
        </template>
      </div>
    </div>

    <!-- Current Step Content -->
    <div>
      <component 
        :is="currentStepComponent" 
        :errors="errors"
        :formData="formData"
        @update-form="updateFormData"
        @validation-status="updateValidationStatus"
      />
    </div>

    <!-- Navigation Buttons - Added responsive wrapper -->
    <div class="navigation-wrapper">
      <form-navigation
        :current-step="currentStep"
        :total-steps="steps.length"
        :is-submitting="isSubmitting"
        :is-valid="isStepValid"
        @prev-step="prevStep"
        @next-step="nextStep"
        @submit-form="submitForm"
      />
    </div>

    <!-- Success Message with View Option -->
    <div v-if="formSubmitted" class="mt-6 p-6 bg-green-100 text-green-700 rounded-md">
      <div class="text-center mb-4">
        <p class="font-bold text-xl">Application Submitted Successfully!</p>
        <p class="mt-2">Your application has been received. We will contact you shortly with further instructions.</p>
        <p class="mt-2 font-semibold">Reference Number: #{{ referenceNumber }}</p>
      </div>
      
      <div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
        <NuxtLink 
          :to="`/admissions/view?ref=${referenceNumber}&email=${encodeURIComponent(formData.email)}`" 
          class="w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-md hover:bg-blue-700 transition text-center"
        >
          View Your Application
        </NuxtLink>
        
        <button
          @click="printApplication"
          class="w-full sm:w-auto px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition text-center"
        >
          Print Application
        </button>
      </div>
      
      <div class="mt-4 text-sm text-center text-gray-600">
        <p>You can always view your application status by logging in with your email.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch, onMounted } from 'vue';
import FormNavigation from './FormNavigation.vue';
import FormConfirmation from './FormConfirmation.vue';
import StudentInfoForm from './StudentInfoForm.vue';
import ParentInfoForm from './ParentInfoForm.vue';
import DocumentUploadForm from './DocumentUploadForm.vue';
import AdditionalInfoForm from './AdditionalInfoForm.vue';

// Accept email and draft data props
const props = defineProps({
  email: {
    type: String,
    default: ''
  },
  draftData: {
    type: Object,
    default: null
  }
});

// Define events
const emit = defineEmits(['form-updated', 'saving-status', 'submission-complete', 'submission-failed']);

// Form steps configuration
const steps = [
  { label: 'Confirmation', component: FormConfirmation },
  { label: 'Student Info', component: StudentInfoForm },
  { label: 'Parent Info', component: ParentInfoForm },
  { label: 'Documents', component: DocumentUploadForm },
  { label: 'Additional Info', component: AdditionalInfoForm }
];

// Track current form step
const currentStep = ref(0);

// Form submission state
const isSubmitting = ref(false);
const formSubmitted = ref(false);
const referenceNumber = ref('');
const errors = ref({});

// Document validation state
const documentsValid = ref(false);

// Autosave state
const autosaveTimeout = ref(null);
const lastSaveTime = ref(null);

// Form data store
const formData = reactive({
  // Student info
  fullName: '',
  dob: '',
  gender: '',
  category: '',
  religion: '',
  aadharNo: '',
  studentMobile: '',
  academicQualification: '',
  passingYear: '',
  prevSchool: '',
  
  // Parent info
  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  annualIncome: '',
  parentMobile: '',
  email: props.email || '',
  address: '',
  
  // Document uploads
  documents: {
    markSheet: null,
    admitCard: null,
    registrationCert: null,
    incomeCert: null,
    casteCert: null,
    aadharCard: null,
    bankPassbook: null
  },
  
  // Additional info
  comments: '',
  declaration: false
});

// Get current step component
const currentStepComponent = computed(() => {
  return steps[currentStep.value].component;
});

// Form validation logic
const isStepValid = computed(() => {
  if (currentStep.value === 0) return true; // Confirmation step
  
  if (currentStep.value === 1) {
    // Student info validation
    return formData.fullName && formData.dob && formData.gender;
  }
  
  if (currentStep.value === 2) {
    // Parent info validation
    return formData.fatherName && formData.motherName && formData.address;
  }
  
  if (currentStep.value === 3) {
    // Document upload validation - use the validation state from the component
    return documentsValid.value;
  }
  
  if (currentStep.value === 4) {
    // Additional info - check declaration
    return formData.declaration;
  }
  
  return false;
});

// Navigation functions
const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++;
    triggerAutosave();
  }
};

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
    triggerAutosave();
  }
};

// Update form data
const updateFormData = (field, value) => {
  if (field.includes('.')) {
    // Handle nested objects like documents.markSheet
    const [object, key] = field.split('.');
    formData[object][key] = value;
  } else {
    formData[field] = value;
  }
  
  // Trigger autosave when data changes
  triggerAutosave();
};

// Update validation status from children
const updateValidationStatus = (isValid) => {
  if (currentStep.value === 3) {
    documentsValid.value = isValid;
  }
};

// Generate reference number
const generateReferenceNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `${year}-${random}`;
};

// Submit form
const submitForm = async () => {
  try {
    isSubmitting.value = true;
    
    // Save as submitted
    const response = await $fetch('/api/application-submit', {
      method: 'POST',
      body: {
        email: formData.email || props.email,
        formData
      }
    });
    
    // Generate a reference number
    referenceNumber.value = generateReferenceNumber();
    
    // Create a submission summary for easy retrieval later
    const submissionSummary = {
      reference: referenceNumber.value,
      email: formData.email,
      fullName: formData.fullName,
      submittedAt: new Date().toISOString()
    };
    
    // Store submission details in localStorage for easier retrieval
    localStorage.setItem('lastSubmission', JSON.stringify(submissionSummary));
    
    // Show success message
    formSubmitted.value = true;
    isSubmitting.value = false;
    
    // Emit event to parent about submission completion
    emit('submission-complete', {
      success: true,
      referenceNumber: referenceNumber.value
    });
    
    // Scroll to success message
    setTimeout(() => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });
    }, 100);
    
  } catch (error) {
    console.error('Error submitting application:', error);
    isSubmitting.value = false;
    
    // Show error message
    errors.value = { 
      submission: 'Failed to submit application. Please try again or contact support.'
    };
    
    emit('submission-failed', { error: error.message });
  }
};

// Add method for printing the application
const printApplication = () => {
  // Create a print-friendly version
  const printWindow = window.open('', '_blank');
  
  if (!printWindow) {
    alert('Please allow pop-ups to print your application');
    return;
  }
  
  // Create formatted HTML content for printing
  let printContent = `
    <html>
    <head>
      <title>Admission Application - ${formData.fullName}</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; padding: 20px; }
        h1 { color: #1a56db; text-align: center; }
        .header { text-align: center; margin-bottom: 30px; }
        .section { margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #eee; }
        .section-title { font-size: 18px; font-weight: bold; color: #1a56db; margin-bottom: 10px; }
        .field { margin-bottom: 10px; }
        .label { font-weight: bold; display: inline-block; min-width: 200px; }
        .ref-number { text-align: center; font-size: 16px; margin: 20px 0; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Admission Application</h1>
        <p class="ref-number">Reference Number: #${referenceNumber.value}</p>
        <p>Submitted on: ${new Date().toLocaleDateString()}</p>
      </div>
      
      <div class="section">
        <div class="section-title">Student Information</div>
        <div class="field"><span class="label">Full Name:</span> ${formData.fullName || 'Not provided'}</div>
        <div class="field"><span class="label">Date of Birth:</span> ${formData.dob || 'Not provided'}</div>
        <div class="field"><span class="label">Gender:</span> ${formData.gender || 'Not provided'}</div>
        <div class="field"><span class="label">Category:</span> ${formData.category || 'Not provided'}</div>
        <div class="field"><span class="label">Religion:</span> ${formData.religion || 'Not provided'}</div>
        <div class="field"><span class="label">Aadhar Number:</span> ${formData.aadharNo || 'Not provided'}</div>
        <div class="field"><span class="label">Mobile:</span> ${formData.studentMobile || 'Not provided'}</div>
      </div>
      
      <div class="section">
        <div class="section-title">Parent Information</div>
        <div class="field"><span class="label">Father's Name:</span> ${formData.fatherName || 'Not provided'}</div>
        <div class="field"><span class="label">Father's Occupation:</span> ${formData.fatherOccupation || 'Not provided'}</div>
        <div class="field"><span class="label">Mother's Name:</span> ${formData.motherName || 'Not provided'}</div>
        <div class="field"><span class="label">Mother's Occupation:</span> ${formData.motherOccupation || 'Not provided'}</div>
        <div class="field"><span class="label">Annual Income:</span> ${formData.annualIncome || 'Not provided'}</div>
        <div class="field"><span class="label">Parent Mobile:</span> ${formData.parentMobile || 'Not provided'}</div>
        <div class="field"><span class="label">Address:</span> ${formData.address || 'Not provided'}</div>
      </div>
      
      <div class="section">
        <div class="section-title">Documents Submitted</div>
        ${getDocumentsListForPrint()}
      </div>
      
      <div class="section">
        <div class="section-title">Additional Information</div>
        <div class="field"><span class="label">Comments:</span> ${formData.comments || 'None'}</div>
        <div class="field"><span class="label">Declaration:</span> ${formData.declaration ? 'Accepted' : 'Not accepted'}</div>
      </div>
    </body>
    </html>
  `;
  
  printWindow.document.write(printContent);
  printWindow.document.close();
  
  // Wait for content to load then print
  setTimeout(() => {
    printWindow.print();
  }, 500);
};

// Helper function to generate document list for printing
const getDocumentsListForPrint = () => {
  if (!formData.documents) return '<div>No documents submitted</div>';
  
  let documentsList = '';
  Object.keys(formData.documents).forEach(docType => {
    if (formData.documents[docType]) {
      const doc = formData.documents[docType];
      const docName = doc.name || 'Document';
      documentsList += `<div class="field"><span class="label">${getDocumentDisplayName(docType)}:</span> ${docName} (Uploaded)</div>`;
    }
  });
  
  return documentsList || '<div>No documents submitted</div>';
};

// Helper function to get display name for document types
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

// Load draft data on mount if available
onMounted(() => {
  // Initialize with email
  formData.email = props.email;
  
  // If draft data is provided, populate the form
  if (props.draftData) {
    populateFormFromDraft(props.draftData);
  }
});

// Extract form data from draft and populate the form
const populateFormFromDraft = (draftData) => {
  console.log('Populating form from draft data:', draftData);
  
  // The actual form data might be nested in the form_data property
  const sourceData = draftData.form_data || draftData;
  
  // Merge draft data into form data
  Object.keys(sourceData).forEach(key => {
    if (key in formData) {
      if (key === 'documents') {
        // Special handling for documents to ensure URLs are properly maintained
        console.log('Found document references in draft:', sourceData.documents);
        
        // Initialize documents object if it doesn't exist
        if (!formData.documents) {
          formData.documents = {};
        }
        
        // Copy each document reference while preserving URL and metadata
        Object.keys(sourceData.documents).forEach(docType => {
          if (sourceData.documents[docType] && 
              (sourceData.documents[docType].url || sourceData.documents[docType].storagePath)) {
            formData.documents[docType] = {
              ...sourceData.documents[docType],
              // Ensure these critical fields are present with proper types
              name: sourceData.documents[docType].name || sourceData.documents[docType].originalName || 'Document',
              url: sourceData.documents[docType].url,
              storagePath: sourceData.documents[docType].storagePath || sourceData.documents[docType].fileName,
              size: parseInt(sourceData.documents[docType].size) || 0,
              type: sourceData.documents[docType].type || determineContentType(sourceData.documents[docType].url),
              uploadedAt: sourceData.documents[docType].uploadedAt || new Date().toISOString()
            };
            console.log(`Restored document reference for ${docType}:`, formData.documents[docType]);
          }
        });
      } else {
        formData[key] = sourceData[key];
        console.log(`Set ${key} to ${sourceData[key]}`);
      }
    }
  });
};

// Helper function to determine content type from URL
const determineContentType = (url) => {
  if (!url) return 'application/octet-stream';
  
  if (url.toLowerCase().endsWith('.pdf')) {
    return 'application/pdf';
  } else if (url.toLowerCase().match(/\.(jpe?g)$/i)) {
    return 'image/jpeg';
  } else if (url.toLowerCase().endsWith('.png')) {
    return 'image/png';
  }
  
  return 'application/octet-stream';
};

// Watch for prop changes - add watcher for draftData
watch(() => props.email, (newEmail) => {
  if (newEmail) {
    formData.email = newEmail;
  }
});

// Watch for draft data changes
watch(() => props.draftData, (newDraftData) => {
  if (newDraftData) {
    console.log('Draft data changed, updating form');
    populateFormFromDraft(newDraftData);
  }
}, { deep: true });

// Autosave functionality
const triggerAutosave = () => {
  // Cancel any existing timeout
  if (autosaveTimeout.value) {
    clearTimeout(autosaveTimeout.value);
  }
  
  // Set new timeout (delay autosave by 2 seconds after last change)
  autosaveTimeout.value = setTimeout(() => {
    saveFormData();
  }, 2000);
};

// Save form data
const saveFormData = async () => {
  try {
    // Get current time
    lastSaveTime.value = new Date();
    
    // Emit form data for parent to handle saving
    emit('form-updated', formData);
  } catch (error) {
    console.error('Error in autosave:', error);
    emit('saving-status', 'Error saving your progress', true);
  }
};

// Expose component methods for parent component
defineExpose({
  nextStep,
  prevStep,
  submitForm
});
</script>

<style scoped>
.form-steps-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  flex-wrap: wrap;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
  margin: 0 4px;
}

.step-circle {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.875rem;
}

.step-label {
  font-size: 0.75rem;
  margin-top: 0.5rem;
  text-align: center;
}

.step-connector {
  flex: 1;
  height: 0.25rem;
  margin: 0 0.5rem;
  min-width: 1rem;
}

/* Responsive styles */
@media (max-width: 640px) {
  .form-steps-container {
    padding: 0 8px;
  }
  
  .step-item {
    margin: 0 2px;
  }
  
  .step-circle {
    width: 2rem;
    height: 2rem;
    font-size: 0.75rem;
  }
  
  .step-label {
    font-size: 0.65rem;
    max-width: 60px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .step-connector {
    height: 0.125rem;
    margin: 0 0.25rem;
    min-width: 0.5rem;
  }
}

@media (max-width: 380px) {
  .form-steps-container {
    justify-content: center;
    gap: 8px 16px;
  }
  
  .step-item {
    flex-basis: 30%;
    margin-bottom: 12px;
  }
  
  .step-circle {
    width: 1.75rem;
    height: 1.75rem;
  }
  
  .step-connector {
    display: none;
  }
}

/* Added responsive styles for navigation buttons wrapper */
.navigation-wrapper {
  width: 100%;
  margin-top: 1.5rem;
}

/* Additional responsive styles */
@media (max-width: 640px) {
  /* Adjust navigation buttons container on small screens */
  .navigation-wrapper {
    margin-top: 1rem;
  }
}

@media (max-width: 380px) {
  /* Further adjust for very small screens */
  .navigation-wrapper {
    padding: 0 0.5rem;
  }
}
</style>
