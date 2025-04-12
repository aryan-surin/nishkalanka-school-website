<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Additional Information</h2>
    
    <div class="mb-6">
      <label for="comments" class="block text-gray-700 font-medium mb-2">Any additional information you would like to share:</label>
      <textarea
        id="comments"
        v-model="localFormData.comments"
        @input="updateField('comments', $event.target.value)"
        rows="4"
        class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
      ></textarea>
    </div>

    <!-- Declaration -->
    <div class="mb-4">
      <div class="flex items-start">
        <div class="flex items-center h-5">
          <input 
            type="checkbox" 
            id="declaration"
            v-model="localFormData.declaration"
            @change="updateField('declaration', $event.target.checked)"
            class="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary" 
            :class="{'border-red-500': errors.declaration}"
          />
        </div>
        <div class="ml-3">
          <label for="declaration" class="text-gray-700">
            I hereby declare that the information provided is true and correct to the best of my knowledge and belief. 
            I understand that any false statement may result in the denial of admission or subsequent dismissal.
          </label>
          <p v-if="errors.declaration" class="text-red-500 text-sm mt-1">{{ errors.declaration }}</p>
        </div>
      </div>
    </div>
    
    <p class="text-sm text-gray-600 italic mt-4">
      By submitting this form, you agree that all the information provided is accurate and complete.
      All documents uploaded are genuine and valid.
    </p>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue';

const props = defineProps({
  formData: {
    type: Object,
    required: true
  },
  errors: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits(['update-form']);

// Create a local copy of formData for the component
const localFormData = reactive({ 
  comments: props.formData.comments || '',
  declaration: props.formData.declaration || false
});

// Update parent form data
const updateField = (field, value) => {
  emit('update-form', field, value);
};

// Sync local data with parent data when component mounts
onMounted(() => {
  localFormData.comments = props.formData.comments || '';
  localFormData.declaration = props.formData.declaration || false;
});
</script>
