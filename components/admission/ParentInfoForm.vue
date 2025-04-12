<template>
  <div>
    <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Parent Information</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label for="fatherName" class="block text-gray-700 font-medium mb-2">Father's Name*</label>
        <input 
          type="text" 
          id="fatherName"
          v-model="localFormData.fatherName"
          @input="updateField('fatherName', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.fatherName}"
        />
        <p v-if="errors.fatherName" class="text-red-500 text-sm mt-1">{{ errors.fatherName }}</p>
      </div>

      <div>
        <label for="fatherOccupation" class="block text-gray-700 font-medium mb-2">Father's Occupation*</label>
        <input 
          type="text" 
          id="fatherOccupation"
          v-model="localFormData.fatherOccupation"
          @input="updateField('fatherOccupation', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.fatherOccupation}"
        />
        <p v-if="errors.fatherOccupation" class="text-red-500 text-sm mt-1">{{ errors.fatherOccupation }}</p>
      </div>

      <div>
        <label for="motherName" class="block text-gray-700 font-medium mb-2">Mother's Name*</label>
        <input 
          type="text" 
          id="motherName"
          v-model="localFormData.motherName"
          @input="updateField('motherName', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.motherName}"
        />
        <p v-if="errors.motherName" class="text-red-500 text-sm mt-1">{{ errors.motherName }}</p>
      </div>

      <div>
        <label for="motherOccupation" class="block text-gray-700 font-medium mb-2">Mother's Occupation*</label>
        <input 
          type="text" 
          id="motherOccupation"
          v-model="localFormData.motherOccupation"
          @input="updateField('motherOccupation', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.motherOccupation}"
        />
        <p v-if="errors.motherOccupation" class="text-red-500 text-sm mt-1">{{ errors.motherOccupation }}</p>
      </div>

      <div class="md:col-span-2">
        <label for="annualIncome" class="block text-gray-700 font-medium mb-2">Annual Income of the Family*</label>
        <input 
          type="text" 
          id="annualIncome"
          v-model="localFormData.annualIncome"
          @input="updateField('annualIncome', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.annualIncome}"
        />
        <p v-if="errors.annualIncome" class="text-red-500 text-sm mt-1">{{ errors.annualIncome }}</p>
      </div>

      <div>
        <label for="parentMobile" class="block text-gray-700 font-medium mb-2">Mobile No. (Parent)*</label>
        <input 
          type="tel" 
          id="parentMobile"
          v-model="localFormData.parentMobile"
          @input="updateField('parentMobile', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.parentMobile}"
        />
        <p v-if="errors.parentMobile" class="text-red-500 text-sm mt-1">{{ errors.parentMobile }}</p>
      </div>

      <div>
        <label for="email" class="block text-gray-700 font-medium mb-2">Email Address*</label>
        <input 
          type="email" 
          id="email"
          v-model="localFormData.email"
          @input="updateField('email', $event.target.value)"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.email}"
        />
        <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
      </div>

      <div class="md:col-span-2">
        <label for="address" class="block text-gray-700 font-medium mb-2">Permanent Address*</label>
        <textarea
          id="address"
          v-model="localFormData.address"
          @input="updateField('address', $event.target.value)"
          rows="3"
          class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
          :class="{'border-red-500': errors.address}"
        ></textarea>
        <p v-if="errors.address" class="text-red-500 text-sm mt-1">{{ errors.address }}</p>
      </div>
    </div>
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
const localFormData = reactive({ ...props.formData });

// Update parent form data
const updateField = (field, value) => {
  emit('update-form', field, value);
};

// Sync local data with parent data when component mounts
onMounted(() => {
  Object.keys(localFormData).forEach(key => {
    if (props.formData[key] !== undefined) {
      localFormData[key] = props.formData[key];
    }
  });
});
</script>
