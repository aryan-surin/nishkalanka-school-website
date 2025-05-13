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
        @proceed-to-payment="initiatePayment"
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
    
    <!-- Payment Error Message -->
    <div v-if="paymentError" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
      <div class="flex items-start">
        <div class="flex-shrink-0">
          <svg class="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-red-800">Payment Error</h3>
          <div class="mt-2 text-sm text-red-700">
            <p>{{ paymentError }}</p>
          </div>
          <div class="mt-4">
            <button 
              type="button" 
              class="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-800 hover:bg-red-100"
              @click="paymentError = null"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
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
import { useRazorpay } from './composables/useRazorpay';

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

// Payment state
const paymentError = ref(null);
const isProcessingPayment = ref(false);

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

// Set up Razorpay payment handling
const {
  initiateRazorpayPayment,
} = useRazorpay(formData, isProcessingPayment);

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

// Initiate payment process
const initiatePayment = async () => {
  try {
    isSubmitting.value = true;
    paymentError.value = null;
    
    // Generate reference number for the application first
    const generatedRefNumber = generateReferenceNumber();
    referenceNumber.value = generatedRefNumber;
    
    // Start Razorpay payment flow
    const paymentResult = await initiateRazorpayPayment(generatedRefNumber);
    
    if (paymentResult.success) {
      // If payment is successful, proceed with submission
      await handleSubmit();
    } else {
      paymentError.value = paymentResult.message || 'Payment failed. Please try again.';
    }
  } catch (error) {
    console.error('Payment error:', error);
    paymentError.value = error.message || 'An unexpected error occurred during payment.';
  } finally {
    isSubmitting.value = false;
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
