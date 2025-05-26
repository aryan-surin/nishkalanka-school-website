<template>
  <div v-if="show" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
      <div class="p-4 border-b flex justify-between items-center">
        <h3 class="font-medium text-lg">{{ title }}</h3>
        <button @click="closePreview" class="text-gray-500 hover:text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div class="p-4 flex-1 overflow-auto">
        <div v-if="contentType === 'image'" class="flex justify-center">
          <img :src="url" class="max-h-[70vh] object-contain" />
        </div>
        
        <div v-else-if="contentType === 'pdf'" class="flex flex-col items-center h-full">
          <iframe 
            :src="url" 
            class="w-full h-[70vh]" 
            type="application/pdf"
          ></iframe>
        </div>
        
        <div v-else class="flex justify-center items-center h-full">
          <p class="text-gray-500">Preview not available for this file type.</p>
        </div>
      </div>
      <div class="p-4 border-t flex justify-end gap-2">
        <button 
          @click="closePreview" 
          class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  url: {
    type: String,
    default: ''
  },
  contentType: {
    type: String,
    default: 'pdf'
  },
  title: {
    type: String,
    default: 'Document Preview'
  }
});

const emit = defineEmits(['close']);

const closePreview = () => {
  emit('close');
};
</script>
