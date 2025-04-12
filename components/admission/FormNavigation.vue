<template>
  <div class="mt-8">
    <!-- Validation Message -->
    <div v-if="currentStep === 3 && !isValid" class="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md text-yellow-700 text-sm">
      <p class="flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        Please upload all required documents before proceeding
      </p>
    </div>
    
    <div class="flex justify-between">
      <button 
        v-if="currentStep > 0"
        type="button"
        @click="$emit('prev-step')"
        class="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition duration-300"
      >
        Previous
      </button>
      <div v-else></div>
      
      <div>
        <button 
          v-if="currentStep < totalSteps - 1"
          type="button"
          @click="$emit('next-step')"
          :disabled="!isValid"
          class="px-6 py-2 bg-primary hover:bg-blue-800 text-white font-medium rounded-md transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ nextButtonText }}
        </button>
        
        <button 
          v-else
          type="button"
          @click="$emit('submit-form')"
          :disabled="!isValid || isSubmitting"
          class="px-8 py-3 bg-primary hover:bg-blue-800 text-white font-bold rounded-md transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ isSubmitting ? 'Submitting...' : 'Submit Application' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentStep: {
    type: Number,
    required: true
  },
  totalSteps: {
    type: Number,
    required: true
  },
  isSubmitting: {
    type: Boolean,
    default: false
  },
  isValid: {
    type: Boolean,
    default: true
  }
});

defineEmits(['prev-step', 'next-step', 'submit-form']);

// Set appropriate text for the next button based on current step
const nextButtonText = computed(() => {
  if (props.currentStep === 2) {
    return 'Continue to Document Upload';
  }
  if (props.currentStep === 3) {
    return 'Review & Finalize';
  }
  return 'Next';
});
</script>
