<template>
  <div>
    <!-- Header Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Admission Application</h1>
        <p class="text-xl text-white text-center mt-4">
          Please fill out this form to apply for admission to the 2024-25 academic year
        </p>
      </div>
    </div>

    <!-- Form Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
        <Form @submit="submitForm" :validation-schema="schema" v-slot="{ errors, isSubmitting }">
          <!-- Student Information -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Student Information</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="firstName" class="block text-gray-700 font-medium mb-2">First Name*</label>
                <Field 
                  name="firstName" 
                  type="text" 
                  id="firstName"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.firstName}"
                />
                <ErrorMessage name="firstName" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="lastName" class="block text-gray-700 font-medium mb-2">Last Name*</label>
                <Field 
                  name="lastName" 
                  type="text" 
                  id="lastName"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.lastName}"
                />
                <ErrorMessage name="lastName" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="dob" class="block text-gray-700 font-medium mb-2">Date of Birth*</label>
                <Field 
                  name="dob" 
                  type="date" 
                  id="dob"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.dob}"
                />
                <ErrorMessage name="dob" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="gender" class="block text-gray-700 font-medium mb-2">Gender*</label>
                <Field 
                  as="select"
                  name="gender" 
                  id="gender"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.gender}"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </Field>
                <ErrorMessage name="gender" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="grade" class="block text-gray-700 font-medium mb-2">Applying for Grade*</label>
                <Field 
                  as="select"
                  name="grade" 
                  id="grade"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.grade}"
                >
                  <option value="">Select Grade</option>
                  <option value="pre-primary">Pre-Primary</option>
                  <option value="1">Class 1</option>
                  <option value="2">Class 2</option>
                  <option value="3">Class 3</option>
                  <option value="4">Class 4</option>
                  <option value="5">Class 5</option>
                  <option value="6">Class 6</option>
                  <option value="7">Class 7</option>
                  <option value="8">Class 8</option>
                  <option value="9">Class 9</option>
                  <option value="10">Class 10</option>
                </Field>
                <ErrorMessage name="grade" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="prevSchool" class="block text-gray-700 font-medium mb-2">Previous School (if any)</label>
                <Field 
                  name="prevSchool" 
                  type="text" 
                  id="prevSchool"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                />
              </div>
            </div>
          </div>

          <!-- Parent/Guardian Information -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Parent/Guardian Information</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="parentName" class="block text-gray-700 font-medium mb-2">Parent/Guardian Full Name*</label>
                <Field 
                  name="parentName" 
                  type="text" 
                  id="parentName"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.parentName}"
                />
                <ErrorMessage name="parentName" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="relationship" class="block text-gray-700 font-medium mb-2">Relationship to Student*</label>
                <Field 
                  name="relationship" 
                  type="text" 
                  id="relationship"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.relationship}"
                />
                <ErrorMessage name="relationship" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="email" class="block text-gray-700 font-medium mb-2">Email Address*</label>
                <Field 
                  name="email" 
                  type="email" 
                  id="email"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.email}"
                />
                <ErrorMessage name="email" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="phone" class="block text-gray-700 font-medium mb-2">Phone Number*</label>
                <Field 
                  name="phone" 
                  type="tel" 
                  id="phone"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.phone}"
                />
                <ErrorMessage name="phone" class="text-red-500 text-sm mt-1" />
              </div>

              <div class="md:col-span-2">
                <label for="address" class="block text-gray-700 font-medium mb-2">Full Address*</label>
                <Field 
                  as="textarea"
                  name="address" 
                  id="address"
                  rows="3"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.address}"
                />
                <ErrorMessage name="address" class="text-red-500 text-sm mt-1" />
              </div>
            </div>
          </div>

          <!-- Additional Information -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Additional Information</h2>
            
            <div>
              <label for="comments" class="block text-gray-700 font-medium mb-2">Any additional information you would like to share:</label>
              <Field 
                as="textarea"
                name="comments" 
                id="comments"
                rows="4"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
              />
            </div>
          </div>

          <!-- Declaration -->
          <div class="mb-8">
            <div class="flex items-start">
              <div class="flex items-center h-5">
                <Field 
                  type="checkbox" 
                  id="declaration"
                  name="declaration"
                  class="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary" 
                  :class="{'border-red-500': errors.declaration}"
                />
              </div>
              <div class="ml-3">
                <label for="declaration" class="text-gray-700">
                  I hereby declare that the information provided is true and correct to the best of my knowledge and belief. 
                  I understand that any false statement may result in the denial of admission or subsequent dismissal of my child.
                </label>
                <ErrorMessage name="declaration" class="text-red-500 text-sm mt-1 block" />
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="text-center">
            <button 
              type="submit" 
              class="px-8 py-3 bg-primary hover:bg-blue-800 text-white font-bold rounded-md transition duration-300"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? 'Submitting...' : 'Submit Application' }}
            </button>
          </div>

          <!-- Success Message -->
          <div v-if="formSubmitted" class="mt-6 p-4 bg-green-100 text-green-700 rounded-md text-center">
            <p class="font-bold">Application Submitted Successfully!</p>
            <p class="mt-2">Your application has been received. We will contact you shortly with further instructions.</p>
            <p class="mt-2">Reference Number: #{{ referenceNumber }}</p>
          </div>
        </Form>

        <!-- Additional Info -->
        <div class="mt-8 text-sm text-gray-500 border-t border-gray-200 pt-4">
          <p>* Required fields</p>
          <p class="mt-2">For any assistance with the application process, please contact our admissions office at 0353 255 0464.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

// Set page metadata
useHead({
  title: 'Application Form - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Apply for admission to Nishkalanka Mata English School for the 2024-25 academic year' }
  ]
})

// Form submission state
const formSubmitted = ref(false);
const referenceNumber = ref('');

// Generate reference number
const generateReferenceNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `${year}-${random}`;
};

// Define validation schema using yup
const schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  dob: yup.date().required('Date of birth is required').max(new Date(), 'Date cannot be in the future'),
  gender: yup.string().required('Please select a gender'),
  grade: yup.string().required('Please select a grade'),
  parentName: yup.string().required('Parent/Guardian name is required'),
  relationship: yup.string().required('Relationship is required'),
  email: yup.string().required('Email is required').email('Please enter a valid email'),
  phone: yup.string().required('Phone number is required').matches(/^[0-9+\-\s()]*$/, 'Please enter a valid phone number'),
  address: yup.string().required('Address is required'),
  declaration: yup.boolean().oneOf([true], 'You must agree to the declaration')
});

// Form submission handler
const submitForm = async (values, actions) => {
  try {
    // Simulate API call with timeout
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Application submitted with values:', values);
    
    // Generate a reference number
    referenceNumber.value = generateReferenceNumber();
    
    // Show success message
    formSubmitted.value = true;
    
    // Scroll to success message
    setTimeout(() => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });
    }, 100);
    
  } catch (error) {
    console.error('Error submitting application:', error);
  }
};
</script>
