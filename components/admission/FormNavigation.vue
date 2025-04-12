<template>
  <div class="flex justify-between mt-8">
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
        Next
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
</template>

<script setup>
defineProps({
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
</script>
