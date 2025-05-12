<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Parent/Guardian Information</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      <!-- Father's Name -->
      <div class="form-group">
        <label for="fatherName" class="block text-sm font-medium text-gray-700 mb-1">Father's Name*</label>
        <input 
          type="text" 
          id="fatherName" 
          v-model="formValues.fatherName"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.fatherName}"
          @blur="validateField('fatherName')"
        />
        <p v-if="errors.fatherName" class="mt-1 text-sm text-red-500">{{ errors.fatherName }}</p>
      </div>
      
      <!-- Father's Occupation -->
      <div class="form-group">
        <label for="fatherOccupation" class="block text-sm font-medium text-gray-700 mb-1">Father's Occupation*</label>
        <input 
          type="text" 
          id="fatherOccupation" 
          v-model="formValues.fatherOccupation"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.fatherOccupation}"
          @blur="validateField('fatherOccupation')"
        />
        <p v-if="errors.fatherOccupation" class="mt-1 text-sm text-red-500">{{ errors.fatherOccupation }}</p>
      </div>
      
      <!-- Mother's Name -->
      <div class="form-group">
        <label for="motherName" class="block text-sm font-medium text-gray-700 mb-1">Mother's Name*</label>
        <input 
          type="text" 
          id="motherName" 
          v-model="formValues.motherName"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.motherName}"
          @blur="validateField('motherName')"
        />
        <p v-if="errors.motherName" class="mt-1 text-sm text-red-500">{{ errors.motherName }}</p>
      </div>
      
      <!-- Mother's Occupation -->
      <div class="form-group">
        <label for="motherOccupation" class="block text-sm font-medium text-gray-700 mb-1">Mother's Occupation*</label>
        <input 
          type="text" 
          id="motherOccupation" 
          v-model="formValues.motherOccupation"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.motherOccupation}"
          @blur="validateField('motherOccupation')"
        />
        <p v-if="errors.motherOccupation" class="mt-1 text-sm text-red-500">{{ errors.motherOccupation }}</p>
      </div>
      
      <!-- Annual Income -->
      <div class="form-group">
        <label for="annualIncome" class="block text-sm font-medium text-gray-700 mb-1">Annual Family Income*</label>
        <input 
          type="number" 
          id="annualIncome" 
          v-model="formValues.annualIncome"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.annualIncome}"
          @blur="validateField('annualIncome')"
        />
        <p v-if="errors.annualIncome" class="mt-1 text-sm text-red-500">{{ errors.annualIncome }}</p>
      </div>
      
      <!-- Parent/Guardian Mobile Number -->
      <div class="form-group">
        <label for="parentMobile" class="block text-sm font-medium text-gray-700 mb-1">Parent Mobile Number*</label>
        <input 
          type="tel" 
          id="parentMobile" 
          v-model="formValues.parentMobile"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.parentMobile}"
          @blur="validateField('parentMobile')"
        />
        <p v-if="errors.parentMobile" class="mt-1 text-sm text-red-500">{{ errors.parentMobile }}</p>
      </div>
    </div>
    
    <!-- Full Width Address Field -->
    <div class="form-group">
      <label for="address" class="block text-sm font-medium text-gray-700 mb-1">Permanent Address*</label>
      <textarea 
        id="address" 
        v-model="formValues.address"
        rows="3"
        class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
        :class="{'border-red-500': errors.address}"
        @blur="validateField('address')"
      ></textarea>
      <p v-if="errors.address" class="mt-1 text-sm text-red-500">{{ errors.address }}</p>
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
  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  annualIncome: '',
  parentMobile: '',
  address: ''
});

// Local validation errors
const errors = reactive({});

// Form validation rules
const validationRules = {
  fatherName: [
    v => !!v || 'Father\'s name is required',
    v => (v && v.length >= 3) || 'Name must be at least 3 characters'
  ],
  fatherOccupation: [v => !!v || 'Father\'s occupation is required'],
  motherName: [
    v => !!v || 'Mother\'s name is required',
    v => (v && v.length >= 3) || 'Name must be at least 3 characters'
  ],
  motherOccupation: [v => !!v || 'Mother\'s occupation is required'],
  annualIncome: [
    v => !!v || 'Annual income is required',
    v => (v && parseInt(v) >= 0) || 'Income must be a positive number'
  ],
  parentMobile: [
    v => !!v || 'Parent mobile number is required',
    v => (v && /^\d{10}$/.test(v)) || 'Enter a valid 10-digit mobile number'
  ],
  address: [
    v => !!v || 'Address is required',
    v => (v && v.length >= 10) || 'Please enter a complete address'
  ]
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
