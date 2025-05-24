<template>
  <div class="mt-6 p-6 bg-green-100 text-green-700 rounded-md">
    <div class="text-center mb-4">
      <p class="font-bold text-xl">Application Submitted Successfully!</p>
      <p class="mt-2">Your application has been submitted. The school will review your application and will contact you once a decision on acceptance has been made. Your application status will be updated accordingly.</p>
      <p class="mt-2 font-semibold">Reference Number: #{{ referenceNumber }}</p>
    </div>
    
    <div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
      <NuxtLink 
        :to="`/admissions/view?ref=${referenceNumber}&email=${encodeURIComponent(formData.email)}`" 
        class="w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-md hover:bg-blue-700 transition text-center"
      >
        View Your Application
      </NuxtLink>
      
      <button
        @click="$emit('print')"
        class="w-full sm:w-auto px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition text-center"
      >
        Print Application
      </button>
    </div>
    
    <div class="mt-4 text-sm text-center text-gray-600">
      <p>You can always view your application status by logging in with your email.</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  referenceNumber: {
    type: String,
    required: true
  },
  formData: {
    type: Object,
    required: true
  }
});

defineEmits(['print']);
</script>
