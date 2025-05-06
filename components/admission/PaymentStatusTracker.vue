<template>
  <div class="payment-flow-tracker">
    <div class="flex items-center justify-between mb-8 relative">
      <!-- Progress line -->
      <div class="absolute h-1 bg-gray-200 top-1/2 left-0 right-0 -mt-0.5 z-0"></div>
      <div class="absolute h-1 bg-primary top-1/2 left-0 -mt-0.5 z-0 transition-all duration-500" 
           :style="{ width: progressWidth }"></div>
      
      <!-- Status Steps -->
      <div v-for="(step, index) in steps" :key="index" 
           class="z-10 flex flex-col items-center relative">
        <div :class="['w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm', 
                     currentStep > index ? 'bg-primary text-white' : 
                     currentStep === index ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600']">
          <svg v-if="currentStep > index" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <span v-else>{{ index + 1 }}</span>
        </div>
        <span :class="['text-xs mt-2 font-medium', 
                       currentStep >= index ? 'text-primary' : 'text-gray-500']">{{ step.label }}</span>
        
        <!-- Current step indicator -->
        <div v-if="currentStep === index" class="absolute -bottom-5 left-1/2 transform -translate-x-1/2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
          </svg>
        </div>
      </div>
    </div>
    
    <!-- Status Description -->
    <div class="text-center mb-4">
      <div :class="['text-sm font-medium', paymentError ? 'text-red-600' : 'text-gray-600']">
        {{ statusDescription }}
      </div>
      
      <!-- Error Message -->
      <div v-if="paymentError" class="mt-2 text-red-600 text-sm">
        {{ paymentErrorMessage }}
        <button @click="retryPayment" class="underline ml-1 font-medium">Retry Payment</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  currentStep: {
    type: Number,
    default: 0
  },
  paymentStatus: {
    type: String,
    default: 'pending' // pending, processing, completed, failed
  },
  paymentError: {
    type: Boolean,
    default: false
  },
  paymentErrorMessage: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['retry-payment']);

// Define steps in the payment flow
const steps = [
  { label: 'Application', description: 'Complete your application details' },
  { label: 'Review', description: 'Review your information' },
  { label: 'Payment', description: 'Submit payment for application' },
  { label: 'Complete', description: 'Application completed' }
];

// Calculate progress width for the progress bar
const progressWidth = computed(() => {
  const totalSteps = steps.length - 1;
  const progress = props.currentStep / totalSteps * 100;
  return `${progress}%`;
});

// Generate status description based on current step and payment status
const statusDescription = computed(() => {
  if (props.currentStep === 0) return 'Fill out your application details';
  if (props.currentStep === 1) return 'Review your application before proceeding';
  if (props.currentStep === 2) {
    if (props.paymentStatus === 'pending') return 'Ready to process payment';
    if (props.paymentStatus === 'processing') return 'Processing your payment...';
    if (props.paymentStatus === 'failed') return 'We encountered an issue with your payment';
    return 'Payment in progress';
  }
  if (props.currentStep === 3) return 'Your application has been successfully submitted';
  
  return 'Complete your application';
});

// Retry payment
const retryPayment = () => {
  emit('retry-payment');
};
</script>

<style scoped>
.payment-flow-tracker {
  padding: 1.5rem;
  background-color: #f8fafc;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
  margin-bottom: 2rem;
}

@media (max-width: 640px) {
  .payment-flow-tracker {
    padding: 1rem 0.5rem;
  }
}
</style>
