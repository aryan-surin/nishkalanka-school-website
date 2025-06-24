<template>
  <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
    <!-- Form Steps Indicator -->
    <form-steps-indicator 
      v-if="!showUpiPaymentScreen"
      :steps="steps" 
      :current-step="currentStep" 
    />

    <!-- Current Step Content -->
    <div v-if="!showUpiPaymentScreen">
      <component 
        :is="currentStepComponent" 
        :errors="errors"
        :formData="formData"
        @update-form="updateFormData"
        @validation-status="updateValidationStatus"
      />
    </div>

    <!-- UPI Payment Screen -->
    <div v-if="showUpiPaymentScreen">
      <upi-payment 
        :formData="formData"
        @payment-proof-submitted="handlePaymentProofSubmitted"
        @upload-error="handleUpiUploadError"
      />
    </div>

    <!-- Navigation Buttons -->
    <div class="navigation-wrapper" v-if="!showUpiPaymentScreen">
      <form-navigation
        :current-step="currentStep"
        :total-steps="steps.length"
        :is-submitting="isSubmitting"
        :is-valid="isStepValid"
        @prev-step="prevStep"
        @next-step="nextStep"
        @show-upi-payment="handleShowUpiPayment"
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
    <div v-if="upiUploadError" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
      <div class="flex items-start">
        <div class="flex-shrink-0">
          <svg class="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-red-800">UPI Screenshot Upload Error</h3>
          <div class="mt-2 text-sm text-red-700">
            <p>{{ upiUploadError }}</p>
          </div>
          <div class="mt-4">
            <button 
              type="button" 
              class="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-800 hover:bg-red-100"
              @click="upiUploadError = null"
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
import UpiPayment from './UpiPayment.vue'; // Import UpiPayment component
import { useFormData } from './composables/useFormData';
import { useFormSubmission } from './composables/useFormSubmission';
import { useFormValidation } from './composables/useFormValidation';
import { usePrintService } from './composables/usePrintService';
import { useFormDraft } from './composables/useFormDraft';
// import { useRazorpay } from './composables/useRazorpay'; // Comment out or remove if not using Razorpay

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
const showUpiPaymentScreen = ref(false); // New state for UPI screen
const upiUploadError = ref(null); // New state for UPI upload errors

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

// Set up Razorpay payment handling - Comment out or remove if not using Razorpay
// const {
//   initiateRazorpayPayment,
// } = useRazorpay(formData, isProcessingPayment);

// Set up print service
const { printApplication } = usePrintService(formData, referenceNumber);

// Set up form draft handling
const { populateFormFromDraft } = useFormDraft(formData);

// Get current step component
const currentStepComponent = computed(() => {
  if (showUpiPaymentScreen.value) {
    return null; // Or some placeholder if needed, but UpiPayment component will be shown
  }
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

// Handle showing the UPI payment screen
const handleShowUpiPayment = () => {
  // Potentially generate reference number here if not already done
  if (!referenceNumber.value) {
    referenceNumber.value = generateReferenceNumber();
    // Update formData with the reference number if it's stored there
    updateFormData('applicationReference', referenceNumber.value); 
  }
  showUpiPaymentScreen.value = true;
  paymentError.value = null; // Clear any previous payment errors
};

// Handle payment proof submission from UpiPayment component
const handlePaymentProofSubmitted = async (proofDetails) => {
  console.log('Payment proof submitted:', proofDetails);
  isSubmitting.value = true;

  // Correctly map the received proofDetails to the formData.paymentProof object
  const paymentProofData = {
    fileName: proofDetails.fileName,
    fileSize: proofDetails.fileSize,
    fileType: proofDetails.fileType,
    url: proofDetails.url, // Use the correct property from the event payload
    storagePath: proofDetails.storagePath, // Use the correct property from the event payload
    uploadedAt: proofDetails.uploadedAt,
    paymentVerified: false, // Add a flag for manual verification
    paymentMode: 'UPI'
  };

  // Update formData with the complete payment proof details
  updateFormData('paymentProof', paymentProofData);

  // Also update the separate paymentDetails object for consistency, if you use it.
  formData.paymentDetails = {
    ...(formData.paymentDetails || {}),
    mode: 'UPI',
    status: 'Pending Verification',
    transactionId: null, 
    // Redundant, but good for consistency if you query this object directly
    screenshotUrl: proofDetails.url, 
    screenshotPath: proofDetails.storagePath,
    uploadedAt: proofDetails.uploadedAt
  };

  // Proceed with final form submission
  try {
    await handleSubmit(); // This is your existing submission logic
    // formSubmitted.value will be set to true by handleSubmit on success
  } catch (error) {
    console.error('Final submission error after UPI proof:', error);
    // errors.value might be populated by handleSubmit
    // Or set a general submission error
    paymentError.value = 'Failed to submit application after uploading proof. Please try again or contact support.';
  } finally {
    isSubmitting.value = false;
  }
};

const handleUpiUploadError = (errorMessage) => {
  upiUploadError.value = errorMessage;
  isSubmitting.value = false; // Ensure isSubmitting is reset if upload fails before final submission
};

// Initiate payment process (original Razorpay, now for UPI)
const initiatePayment = async () => {
  // This function is now effectively replaced by handleShowUpiPayment for the UPI flow
  // If you need to keep Razorpay as an option, you'd need more complex logic here.
  // For now, we assume UPI is the only path when 'Proceed to Payment' is clicked.
  handleShowUpiPayment();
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
