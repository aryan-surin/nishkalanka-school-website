<template>
  <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
    <!-- Form Steps Indicator -->
    <div class="mb-8">
      <div class="flex items-center justify-between">
        <template v-for="(step, index) in steps" :key="index">
          <div 
            class="flex flex-col items-center"
            :class="{'opacity-50': currentStep < index}"
          >
            <div 
              class="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
              :class="currentStep >= index ? 'bg-primary' : 'bg-gray-300'"
            >
              {{ index + 1 }}
            </div>
            <span class="text-xs mt-2 text-center">{{ step.label }}</span>
          </div>
          
          <div 
            v-if="index < steps.length - 1" 
            class="flex-1 h-1 mx-2"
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

    <!-- Navigation Buttons -->
    <form-navigation
      :current-step="currentStep"
      :total-steps="steps.length"
      :is-submitting="isSubmitting"
      :is-valid="isStepValid"
      @prev-step="prevStep"
      @next-step="nextStep"
      @submit-form="submitForm"
    />

    <!-- Success Message -->
    <div v-if="formSubmitted" class="mt-6 p-4 bg-green-100 text-green-700 rounded-md text-center">
      <p class="font-bold">Application Submitted Successfully!</p>
      <p class="mt-2">Your application has been received. We will contact you shortly with further instructions.</p>
      <p class="mt-2">Reference Number: #{{ referenceNumber }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue';
import FormNavigation from './FormNavigation.vue';
import FormConfirmation from './FormConfirmation.vue';
import StudentInfoForm from './StudentInfoForm.vue';
import ParentInfoForm from './ParentInfoForm.vue';
import DocumentUploadForm from './DocumentUploadForm.vue';
import AdditionalInfoForm from './AdditionalInfoForm.vue';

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
  email: '',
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

// Form validation logic (simplified - would use validation library in production)
const isStepValid = computed(() => {
  // Basic validation logic - would be more robust in real implementation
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
  }
};

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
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
};

// Update validation status from children
const updateValidationStatus = (isValid) => {
  // This is specifically for the document upload component validation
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
    
    // Simulate API call with timeout
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Application submitted with values:', formData);
    
    // Generate a reference number
    referenceNumber.value = generateReferenceNumber();
    
    // Show success message
    formSubmitted.value = true;
    isSubmitting.value = false;
    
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
  }
};

// Expose component methods for parent component
defineExpose({
  nextStep,
  prevStep,
  submitForm
});
</script>
