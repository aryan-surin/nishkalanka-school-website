<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Student Information</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="md:col-span-2">
        <label for="fullName" class="block text-gray-700 font-medium mb-2">Name of the Student*</label>
        <input 
          type="text" 
          id="fullName"
          v-model="localFormData.fullName"
          @input="updateField('fullName', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.fullName}"
        />
        <p v-if="errors.fullName" class="text-red-500 text-sm mt-1">{{ errors.fullName }}</p>
      </div>

      <div>
        <label for="dob" class="block text-gray-700 font-medium mb-2">Date of Birth*</label>
        <input 
          type="date" 
          id="dob"
          v-model="localFormData.dob"
          @input="updateField('dob', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.dob}"
        />
        <p v-if="errors.dob" class="text-red-500 text-sm mt-1">{{ errors.dob }}</p>
      </div>

      <div>
        <label for="gender" class="block text-gray-700 font-medium mb-2">Gender*</label>
        <select
          id="gender"
          v-model="localFormData.gender"
          @change="updateField('gender', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.gender}"
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <p v-if="errors.gender" class="text-red-500 text-sm mt-1">{{ errors.gender }}</p>
      </div>

      <div>
        <label for="category" class="block text-gray-700 font-medium mb-2">Category*</label>
        <select
          id="category"
          v-model="localFormData.category"
          @change="updateField('category', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.category}"
        >
          <option value="">Select Category</option>
          <option value="GENERAL">GENERAL</option>
          <option value="SC">SC</option>
          <option value="ST">ST</option>
          <option value="OBC">OBC</option>
        </select>
        <p v-if="errors.category" class="text-red-500 text-sm mt-1">{{ errors.category }}</p>
      </div>

      <div>
        <label for="religion" class="block text-gray-700 font-medium mb-2">Religion*</label>
        <select
          id="religion"
          v-model="localFormData.religion"
          @change="updateField('religion', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.religion}"
        >
          <option value="">Select Religion</option>
          <option value="Christian">Christian</option>
          <option value="Hindu">Hindu</option>
          <option value="Muslim">Muslim</option>
          <option value="Jain">Jain</option>
          <option value="Buddhism">Buddhism</option>
          <option value="Sarna">Sarna</option>
          <option value="Other">Other</option>
        </select>
        <p v-if="errors.religion" class="text-red-500 text-sm mt-1">{{ errors.religion }}</p>
      </div>

      <div>
        <label for="aadharNo" class="block text-gray-700 font-medium mb-2">Aadhar Number*</label>
        <input 
          type="text" 
          id="aadharNo"
          v-model="localFormData.aadharNo"
          @input="updateField('aadharNo', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.aadharNo}"
        />
        <p v-if="errors.aadharNo" class="text-red-500 text-sm mt-1">{{ errors.aadharNo }}</p>
      </div>

      <div>
        <label for="studentMobile" class="block text-gray-700 font-medium mb-2">Mobile No. (Student)*</label>
        <input 
          type="tel" 
          id="studentMobile"
          v-model="localFormData.studentMobile"
          @input="updateField('studentMobile', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.studentMobile}"
        />
        <p v-if="errors.studentMobile" class="text-red-500 text-sm mt-1">{{ errors.studentMobile }}</p>
      </div>

      <div>
        <label for="academicQualification" class="block text-gray-700 font-medium mb-2">Academic Qualification*</label>
        <input 
          type="text" 
          id="academicQualification"
          v-model="localFormData.academicQualification"
          @input="updateField('academicQualification', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.academicQualification}"
        />
        <p v-if="errors.academicQualification" class="text-red-500 text-sm mt-1">{{ errors.academicQualification }}</p>
      </div>

      <div>
        <label for="passingYear" class="block text-gray-700 font-medium mb-2">Passing Year*</label>
        <select
          id="passingYear"
          v-model="localFormData.passingYear"
          @change="updateField('passingYear', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary"
          :class="{'border-red-500': errors.passingYear}"
        >
          <option value="">Select Passing Year</option>
          <option v-for="year in passingYears" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
        <p v-if="errors.passingYear" class="text-red-500 text-sm mt-1">{{ errors.passingYear }}</p>
      </div>

      <div>
        <label for="subjectStream" class="block text-gray-700 font-medium mb-2">Applying for Subject Stream*</label>
        <select
          id="subjectStream"
          v-model="localFormData.subjectStream"
          @change="updateField('subjectStream', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary"
          :class="{'border-red-500': errors.subjectStream}"
        >
          <option value="">Select Stream</option>
          <option value="Arts">Arts</option>
          <option value="Commerce">Commerce</option>
        </select>
        <p v-if="errors.subjectStream" class="text-red-500 text-sm mt-1">{{ errors.subjectStream }}</p>
      </div>

      <div class="md:col-span-2">
        <label for="prevSchool" class="block text-gray-700 font-medium mb-2">Last School Attended*</label>
        <input 
          type="text" 
          id="prevSchool"
          v-model="localFormData.prevSchool"
          @input="updateField('prevSchool', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary"
          :class="{'border-red-500': errors.prevSchool}" 
        />
        <p v-if="errors.prevSchool" class="text-red-500 text-sm mt-1">{{ errors.prevSchool }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted, watch, computed } from 'vue';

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
const localFormData = reactive({ ...props.formData });

// Compute the list of passing years
const passingYears = computed(() => {
  const currentYear = new Date().getFullYear();
  const startYear = 2015;
  const endYear = currentYear + 2;
  const years = [];
  for (let year = endYear; year >= startYear; year--) {
    years.push(year);
  }
  return years;
});

// Update parent form data
const updateField = (field, value) => {
  emit('update-form', field, value);
};

// Create a function to sync data that can be called from multiple places
const syncFormData = () => {
  // Fields to copy from parent form
  const fieldsToCopy = [
    'fullName', 'dob', 'gender', 'category', 'religion', 
    'aadharNo', 'studentMobile', 'academicQualification', 
    'passingYear', 'subjectStream', 'prevSchool' // Added subjectStream
  ];
  
  fieldsToCopy.forEach(key => {
    if (props.formData[key] !== undefined) {
      localFormData[key] = props.formData[key];
      console.log(`StudentInfoForm: Synced ${key} = ${props.formData[key]}`);
    }
  });
};

// Sync local data with parent data when component mounts
onMounted(() => {
  syncFormData();
});

// Watch for changes to parent formData and update local data accordingly
watch(() => props.formData, () => {
  console.log('StudentInfoForm: Parent formData changed, syncing...');
  syncFormData();
}, { deep: true });
</script>
