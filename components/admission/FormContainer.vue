<template>
  <div class="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
    <!-- Form Steps -->
    <div class="form-steps-container mb-8">
      <div class="form-step" 
        v-for="(step, index) in steps" 
        :key="index" 
        :class="{ 
          'active': index === formStore.currentStep, 
          'complete': index < formStore.currentStep 
        }"
      >
        <div class="step-number">{{ index + 1 }}</div>
        <div class="step-label">{{ step.label }}</div>
      </div>
    </div>
    
    <!-- Current Step Component -->
    <div>
      <component 
        :is="currentStepComponent" 
        :errors="errors"
        @validation-status="updateValidationStatus"
      />
    </div>

    <!-- Navigation Buttons -->
    <div class="navigation-wrapper">
      <form-navigation
        :current-step="formStore.currentStep"
        :total-steps="steps.length"
        :is-submitting="formStore.isSubmitting"
        :is-valid="isStepValid"
        @prev-step="formStore.prevStep"
        @next-step="formStore.nextStep"
        @submit-form="submitForm"
      />
    </div>

    <!-- Success Message -->
    <div v-if="formStore.formSubmitted" class="mt-6 p-4 bg-green-100 text-green-700 rounded-md text-center">
      <p class="font-bold">Application Submitted Successfully!</p>
      <p class="mt-2">Your application has been received. We will contact you shortly with further instructions.</p>
      <p class="mt-2">Reference Number: #{{ formStore.referenceNumber }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch } from 'vue';
import { useAdmissionFormStore } from '~/stores/admissionForm';
import FormNavigation from './FormNavigation.vue';
import FormConfirmation from './FormConfirmation.vue';
import StudentInfoForm from './StudentInfoForm.vue';
import ParentInfoForm from './ParentInfoForm.vue';
import DocumentUploadForm from './DocumentUploadForm.vue';
import AdditionalInfoForm from './AdditionalInfoForm.vue';

// Use the form store
const formStore = useAdmissionFormStore();

// Form steps configuration
const steps = [
  { label: 'Confirmation', component: FormConfirmation },
  { label: 'Student Info', component: StudentInfoForm },
  { label: 'Parent Info', component: ParentInfoForm },
  { label: 'Documents', component: DocumentUploadForm },
  { label: 'Additional Info', component: AdditionalInfoForm }
];

// Get current step component
const currentStepComponent = computed(() => {
  return steps[formStore.currentStep].component;
});

// Form validation state
const errors = reactive({});
const documentsValid = ref(false);

// Determine if current step is valid
const isStepValid = computed(() => {
  if (formStore.currentStep === 3) {
    // Document upload validation
    return documentsValid.value;
  }
  
  return formStore.isStepValid;
});

// Update validation status from document upload component
const updateValidationStatus = (isValid) => {
  if (formStore.currentStep === 3) {
    documentsValid.value = isValid;
  }
};

// Submit form
const submitForm = async () => {
  const success = await formStore.submitForm();
  
  if (success) {
    // Payment redirection happens in the store
    formStore.nextStep(); // Move to payment step
  }
};
</script>

<style scoped>
.form-steps-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  margin: 0 auto 2rem;
}

.form-steps-container::before {
  content: '';
  position: absolute;
  top: 18px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #e2e8f0;
  z-index: 1;
}

.form-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  width: 20%;
}

.step-number {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: white;
  border: 2px solid #cbd5e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
}

.step-label {
  font-size: 0.875rem;
  color: #718096;
  transition: all 0.3s ease;
  text-align: center;
}

.form-step.active .step-number {
  background-color: #4A6CF7;
  color: white;
  border-color: #4A6CF7;
}

.form-step.active .step-label {
  color: #4A6CF7;
  font-weight: 600;
}

.form-step.complete .step-number {
  background-color: #48BB78;
  color: white;
  border-color: #48BB78;
}

.navigation-wrapper {
  margin-top: 2rem;
}

@media (max-width: 640px) {
  .form-steps-container {
    overflow-x: auto;
    padding-bottom: 1rem;
    justify-content: flex-start;
  }
  
  .form-step {
    min-width: 100px;
    margin-right: 10px;
  }
  
  .step-label {
    font-size: 0.75rem;
  }
}
</style>
