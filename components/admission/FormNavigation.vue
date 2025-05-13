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
    
    <div class="flex flex-wrap justify-between items-center gap-4">
      <button 
        v-if="currentStep > 0"
        type="button"
        @click="$emit('prev-step')"
        class="responsive-button secondary-button"
      >
        Previous
      </button>
      
      <div v-else class="responsive-button-placeholder"></div>
      
      <div>
        <button 
          v-if="currentStep < totalSteps - 1"
          type="button"
          @click="$emit('next-step')"
          :disabled="!isValid"
          class="responsive-button primary-button"
        >
          {{ nextButtonText }}
        </button>
        
        <button 
          v-else
          type="button"
          @click="$emit('proceed-to-payment')"
          :disabled="!isValid || isSubmitting"
          class="responsive-button primary-button submit-button"
        >
          {{ isSubmitting ? 'Processing...' : 'Proceed to Payment' }}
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

defineEmits(['prev-step', 'next-step', 'proceed-to-payment']);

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

<style scoped>
.responsive-button {
  border-radius: 0.375rem;
  font-weight: 500;
  transition: all 0.3s ease;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.primary-button {
  background-color: var(--primary-color, #1e40af);
  color: white;
  padding: 0.5rem 1.5rem;
  font-weight: 500;
}

.primary-button:hover:not(:disabled) {
  background-color: var(--primary-hover-color, #1e3a8a);
}

.primary-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.secondary-button {
  background-color: #e5e7eb;
  color: #4b5563;
  padding: 0.5rem 1.5rem;
}

.secondary-button:hover {
  background-color: #d1d5db;
}

.submit-button {
  padding: 0.625rem 1.75rem;
  font-weight: 600;
}

.responsive-button-placeholder {
  width: 88px;
}

/* Responsive styles */
@media (max-width: 768px) {
  .responsive-button {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }
  
  .submit-button {
    padding: 0.5rem 1.5rem;
  }
}

@media (max-width: 640px) {
  .responsive-button {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }
  
  .responsive-button-placeholder {
    width: 0;
  }
}

@media (max-width: 480px) {
  .responsive-button {
    padding: 0.5rem 0.75rem;
    width: 100%;
    margin-top: 0.5rem;
  }
  
  /* Make buttons full width and stack them on very small screens */
  div.flex {
    flex-direction: column;
    width: 100%;
  }
  
  /* Ensure consistent button heights */
  button {
    min-height: 42px;
  }
}
</style>
