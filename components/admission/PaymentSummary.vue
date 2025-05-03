<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-2xl font-bold text-primary mb-6 text-center">Application Payment</h2>
    
    <div class="mb-8">
      <div class="flex justify-between py-2 border-b">
        <span class="text-gray-700">Application Reference</span>
        <span class="font-semibold">{{ referenceNumber }}</span>
      </div>
      <div class="flex justify-between py-2 border-b">
        <span class="text-gray-700">Application Fee</span>
        <span class="font-semibold">₹500.00</span>
      </div>
      <div class="flex justify-between py-2 border-b">
        <span class="text-gray-700">Processing Fee</span>
        <span class="font-semibold">₹20.00</span>
      </div>
      <div class="flex justify-between py-3 mt-2">
        <span class="text-gray-800 font-bold">Total</span>
        <span class="font-bold text-primary">₹520.00</span>
      </div>
    </div>
    
    <div class="bg-gray-50 p-4 rounded-md mb-6">
      <h3 class="font-semibold text-gray-700 mb-2">Payment Information</h3>
      <p class="text-sm text-gray-600">
        Your payment is processed securely through Stripe. After payment, your application will be marked as complete and submitted for review.
      </p>
    </div>
    
    <div class="text-center">
      <button 
        @click="initiatePayment" 
        class="bg-accent hover:bg-yellow-500 text-primary px-6 py-3 rounded-md font-bold text-lg shadow-md transition duration-300"
        :disabled="isLoading"
      >
        <span v-if="isLoading" class="flex items-center justify-center">
          <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </span>
        <span v-else>Proceed to Payment</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  referenceNumber: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['payment-complete']);

const isLoading = ref(false);

const initiatePayment = async () => {
  try {
    isLoading.value = true;
    
    // Call API to create Stripe checkout session
    const { url } = await $fetch('/api/stripe/create-checkout', {
      method: 'POST',
      body: {
        referenceNumber: props.referenceNumber
      }
    });
    
    // Redirect to Stripe checkout
    window.location.href = url;
  } catch (err) {
    console.error('Error initiating payment:', err);
    alert('Failed to process payment. Please try again.');
    isLoading.value = false;
  }
};
</script>
