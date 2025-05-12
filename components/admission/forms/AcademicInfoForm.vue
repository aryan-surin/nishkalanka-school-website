<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Academic Information</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      <!-- Previous School -->
      <div class="form-group">
        <label for="prevSchool" class="block text-sm font-medium text-gray-700 mb-1">Previous School*</label>
        <input 
          type="text" 
          id="prevSchool" 
          v-model="formValues.prevSchool"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.prevSchool}"
          @blur="validateField('prevSchool')"
        />
        <p v-if="errors.prevSchool" class="mt-1 text-sm text-red-500">{{ errors.prevSchool }}</p>
      </div>
      
      <!-- Madhyamik Board -->
      <div class="form-group">
        <label for="board" class="block text-sm font-medium text-gray-700 mb-1">Madhyamik Board*</label>
        <select 
          id="board" 
          v-model="formValues.board"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.board}"
          @blur="validateField('board')"
        >
          <option value="" disabled>Select Board</option>
          <option value="WBBSE">WBBSE</option>
          <option value="CBSE">CBSE</option>
          <option value="ICSE">ICSE</option>
          <option value="Other">Other</option>
        </select>
        <p v-if="errors.board" class="mt-1 text-sm text-red-500">{{ errors.board }}</p>
      </div>
      
      <!-- Year of Passing Madhyamik -->
      <div class="form-group">
        <label for="passingYear" class="block text-sm font-medium text-gray-700 mb-1">Year of Passing Madhyamik*</label>
        <input 
          type="number" 
          id="passingYear" 
          v-model="formValues.passingYear"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.passingYear}"
          @blur="validateField('passingYear')"
        />
        <p v-if="errors.passingYear" class="mt-1 text-sm text-red-500">{{ errors.passingYear }}</p>
      </div>
      
      <!-- Madhyamik Roll Number -->
      <div class="form-group">
        <label for="rollNumber" class="block text-sm font-medium text-gray-700 mb-1">Madhyamik Roll Number*</label>
        <input 
          type="text" 
          id="rollNumber" 
          v-model="formValues.rollNumber"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.rollNumber}"
          @blur="validateField('rollNumber')"
        />
        <p v-if="errors.rollNumber" class="mt-1 text-sm text-red-500">{{ errors.rollNumber }}</p>
      </div>
      
      <!-- Madhyamik Percentage -->
      <div class="form-group">
        <label for="percentage" class="block text-sm font-medium text-gray-700 mb-1">Madhyamik Percentage*</label>
        <input 
          type="number" 
          id="percentage" 
          v-model="formValues.percentage"
          step="0.01"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.percentage}"
          @blur="validateField('percentage')"
        />
        <p v-if="errors.percentage" class="mt-1 text-sm text-red-500">{{ errors.percentage }}</p>
      </div>
      
      <!-- Preferred Stream -->
      <div class="form-group">
        <label for="stream" class="block text-sm font-medium text-gray-700 mb-1">Preferred Stream*</label>
        <select 
          id="stream" 
          v-model="formValues.stream"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.stream}"
          @blur="validateField('stream')"
        >
          <option value="" disabled>Select Stream</option>
          <option value="Arts">Arts</option>
          <option value="Commerce">Commerce</option>
        </select>
        <p v-if="errors.stream" class="mt-1 text-sm text-red-500">{{ errors.stream }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, onMounted, defineProps, defineEmits } from 'vue';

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

const emit = defineEmits(['update-form', 'validation-status']);

// Local form values state
const formValues = reactive({
  prevSchool: '',
  board: '',
  passingYear: '',
  rollNumber: '',
  percentage: '',
  stream: ''
});

// Local validation errors
const errors = reactive({});

// Current year for validation
const currentYear = new Date().getFullYear();

// Form validation rules
const validationRules = {
  prevSchool: [
    v => !!v || 'Previous school name is required',
    v => (v && v.length >= 3) || 'School name must be at least 3 characters'
  ],
  board: [v => !!v || 'Board is required'],
  passingYear: [
    v => !!v || 'Year of passing is required',
    v => (v && parseInt(v) >= currentYear - 5) || `Year must be ${currentYear - 5} or later`,
    v => (v && parseInt(v) <= currentYear) || 'Year cannot be in the future'
  ],
  rollNumber: [v => !!v || 'Roll number is required'],
  percentage: [
    v => !!v || 'Percentage is required',
    v => (v && parseFloat(v) >= 0) || 'Percentage must be positive',
    v => (v && parseFloat(v) <= 100) || 'Percentage cannot exceed 100'
  ],
  stream: [v => !!v || 'Stream selection is required']
};

// Validation function
const validateField = (fieldName) => {
  const value = formValues[fieldName];
  const rules = validationRules[fieldName];
  
  if (!rules) return true;
  
  for (const rule of rules) {
    const result = rule(value);
    if (result !== true) {
      errors[fieldName] = result;
      return false;
    }
  }
  
  errors[fieldName] = '';
  return true;
};

// Validate all fields
const validateAllFields = () => {
  let isValid = true;
  for (const field in validationRules) {
    isValid = validateField(field) && isValid;
  }
  return isValid;
};

// Watch for changes in formData
watch(() => props.formData, (newFormData) => {
  if (newFormData) {
    // Update local form values from parent
    for (const key in formValues) {
      if (key in newFormData) {
        formValues[key] = newFormData[key];
      }
    }
  }
}, { deep: true, immediate: true });

// Watch for changes in formValues and emit to parent
watch(formValues, (newFormValues) => {
  // Update parent formData
  for (const key in newFormValues) {
    emit('update-form', key, newFormValues[key]);
  }
  
  // Validate and emit validation status
  const isValid = validateAllFields();
  emit('validation-status', isValid);
}, { deep: true });

// Initialize from props on mount
onMounted(() => {
  // Copy initial formData to formValues
  if (props.formData) {
    for (const key in formValues) {
      if (key in props.formData) {
        formValues[key] = props.formData[key];
      }
    }
  }
  
  // Set initial validation state
  const isValid = validateAllFields();
  emit('validation-status', isValid);
});
</script>

<style scoped>
.form-group {
  margin-bottom: 1rem;
}
</style>
