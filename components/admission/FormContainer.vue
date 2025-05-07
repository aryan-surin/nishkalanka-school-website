<template>
  <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
    <!-- Form Steps Indicator -->
    <form-steps-indicator 
      :steps="steps" 
      :current-step="currentStep" 
    />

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

    <!-- Success Message -->
    <form-submission-success
      v-if="formSubmitted"
      :reference-number="referenceNumber"
      :form-data="formData"
      @print="printApplication"
      @back-to-form="goBackToForm"
    />
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch, onMounted } from 'vue';
import FormNavigation from './FormNavigation.vue';
import FormStepsIndicator from './FormStepsIndicator.vue';
import FormSubmissionSuccess from './FormSubmissionSuccess.vue';
import FormConfirmation from './FormConfirmation.vue';
import StudentInfoForm from './StudentInfoForm.vue';
import ParentInfoForm from './ParentInfoForm.vue';
import DocumentUploadForm from './DocumentUploadForm.vue';
import AdditionalInfoForm from './AdditionalInfoForm.vue';
import { useFormData } from './composables/useFormData';
import { useFormSubmission } from './composables/useFormSubmission';
import { useFormValidation } from './composables/useFormValidation';
import { usePrintService } from './composables/usePrintService';
import { useFormDraft } from './composables/useFormDraft';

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

// Set up form data management
const { 
  formData, 
  updateFormData, 
  triggerAutosave 
} = useFormData(props.email, emit);

// Set up form validation
const { 
  isStepValid, 
  updateValidationStatus 
} = useFormValidation(formData, currentStep, documentsValid);

// Set up form submission
const { 
  submitForm: handleSubmit,
  generateReferenceNumber 
} = useFormSubmission(formData, isSubmitting, errors, formSubmitted, referenceNumber, emit);

// Set up print service
const { printApplication } = usePrintService(formData, referenceNumber);

// Set up form draft handling
const { populateFormFromDraft } = useFormDraft(formData);

// Get current step component
const currentStepComponent = computed(() => {
  return steps[currentStep.value].component;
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

// Submit form wrapper
const submitForm = async () => {
  await handleSubmit();
};

// Add a function to go back to form
const goBackToForm = (stepIndex) => {
  // Set form as not submitted to hide success message
  formSubmitted.value = false;
  
  // Go to the specified step (StudentInfoForm)
  currentStep.value = stepIndex;
  
  // Scroll to top for better UX
  window.scrollTo({ top: 0, behavior: 'smooth' });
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

// Watch for prop changes
watch(() => props.email, (newEmail) => {
  if (newEmail) {
    formData.email = newEmail;
  }
});

// Watch for draft data changes
watch(() => props.draftData, (newDraftData) => {
  if (newDraftData) {
    populateFormFromDraft(newDraftData);
  }
}, { deep: true });

// Expose component methods for parent component
defineExpose({
  nextStep,
  prevStep,
  submitForm,
  goBackToForm,
  currentStep // Expose currentStep directly as well
});
</script>

<style scoped>
/* Navigation wrapper styles */
.navigation-wrapper {
  width: 100%;
  margin-top: 1.5rem;
}

/* Additional responsive styles */
@media (max-width: 640px) {
  .navigation-wrapper {
    margin-top: 1rem;
  }
}

@media (max-width: 380px) {
  .navigation-wrapper {
    padding: 0 0.5rem;
  }
}
</style>
