<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Personal Information</h2>
    
    <!-- Form grid with responsive design -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      <!-- Full Name -->
      <div class="form-group">
        <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1">Full Name*</label>
        <input 
          type="text" 
          id="fullName" 
          v-model="formValues.fullName"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.fullName}"
          @blur="validateField('fullName')"
        />
        <p v-if="errors.fullName" class="mt-1 text-sm text-red-500">{{ errors.fullName }}</p>
      </div>
      
      <!-- Date of Birth -->
      <div class="form-group">
        <label for="dob" class="block text-sm font-medium text-gray-700 mb-1">Date of Birth*</label>
        <input 
          type="date" 
          id="dob" 
          v-model="formValues.dob"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.dob}"
          @blur="validateField('dob')"
        />
        <p v-if="errors.dob" class="mt-1 text-sm text-red-500">{{ errors.dob }}</p>
      </div>
      
      <!-- Gender -->
      <div class="form-group">
        <label for="gender" class="block text-sm font-medium text-gray-700 mb-1">Gender*</label>
        <select 
          id="gender" 
          v-model="formValues.gender"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.gender}"
          @blur="validateField('gender')"
        >
          <option value="" disabled>Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <p v-if="errors.gender" class="mt-1 text-sm text-red-500">{{ errors.gender }}</p>
      </div>
      
      <!-- Category -->
      <div class="form-group">
        <label for="category" class="block text-sm font-medium text-gray-700 mb-1">Category*</label>
        <select 
          id="category" 
          v-model="formValues.category"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.category}"
          @blur="validateField('category')"
        >
          <option value="" disabled>Select Category</option>
          <option value="General">General</option>
          <option value="SC">SC</option>
          <option value="ST">ST</option>
          <option value="OBC-A">OBC-A</option>
          <option value="OBC-B">OBC-B</option>
        </select>
        <p v-if="errors.category" class="mt-1 text-sm text-red-500">{{ errors.category }}</p>
      </div>
      
      <!-- Religion -->
      <div class="form-group">
        <label for="religion" class="block text-sm font-medium text-gray-700 mb-1">Religion*</label>
        <input 
          type="text" 
          id="religion" 
          v-model="formValues.religion"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.religion}"
          @blur="validateField('religion')"
        />
        <p v-if="errors.religion" class="mt-1 text-sm text-red-500">{{ errors.religion }}</p>
      </div>
      
      <!-- Aadhar Number -->
      <div class="form-group">
        <label for="aadharNo" class="block text-sm font-medium text-gray-700 mb-1">Aadhar Number*</label>
        <input 
          type="text" 
          id="aadharNo" 
          v-model="formValues.aadharNo"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.aadharNo}"
          @blur="validateField('aadharNo')"
        />
        <p v-if="errors.aadharNo" class="mt-1 text-sm text-red-500">{{ errors.aadharNo }}</p>
      </div>
      
      <!-- Student Mobile Number -->
      <div class="form-group">
        <label for="studentMobile" class="block text-sm font-medium text-gray-700 mb-1">Student Mobile Number*</label>
        <input 
          type="tel" 
          id="studentMobile" 
          v-model="formValues.studentMobile"
          class="w-full p-2 border rounded-md focus:ring-primary focus:border-primary"
          :class="{'border-red-500': errors.studentMobile}"
          @blur="validateField('studentMobile')"
        />
        <p v-if="errors.studentMobile" class="mt-1 text-sm text-red-500">{{ errors.studentMobile }}</p>
      </div>
      
      <!-- Email (readonly, comes from authentication) -->
      <div class="form-group">
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email* (verified)</label>
        <input 
          type="email" 
          id="email" 
          v-model="formValues.email"
          class="w-full p-2 border rounded-md bg-gray-100"
          readonly
        />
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
  fullName: '',
  dob: '',
  gender: '',
  category: '',
  religion: '',
  aadharNo: '',
  studentMobile: '',
  email: props.formData.email || ''
});

// Local validation errors
const errors = reactive({});

// Form validation rules
const validationRules = {
  fullName: [
    v => !!v || 'Name is required',
    v => (v && v.length >= 3) || 'Name must be at least 3 characters'
  ],
  dob: [
    v => !!v || 'Date of birth is required',
    v => {
      if (!v) return true;
      const today = new Date();
      const birthDate = new Date(v);
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
      return age >= 14 || 'You must be at least 14 years old';
    }
  ],
  gender: [v => !!v || 'Gender is required'],
  category: [v => !!v || 'Category is required'],
  religion: [v => !!v || 'Religion is required'],
  aadharNo: [
    v => !!v || 'Aadhar number is required',
    v => (v && /^\d{12}$/.test(v)) || 'Aadhar number must be 12 digits'
  ],
  studentMobile: [
    v => !!v || 'Mobile number is required',
    v => (v && /^\d{10}$/.test(v)) || 'Enter a valid 10-digit mobile number'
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
