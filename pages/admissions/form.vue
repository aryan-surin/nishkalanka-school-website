<template>
  <div>
    <!-- Header Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Admission Application</h1>
        <p class="text-xl text-white text-center mt-4">
          Please fill out this form to apply for admission for the academic year 2025-2026
        </p>
        <p class="text-lg text-white text-center mt-2">
          Class XI (WBCHSE -H.S. CODE-207182) ARTS & COMMERCE STREAM
        </p>
      </div>
    </div>

    <!-- Form Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
        <!-- Confirmation Section (before showing the full form) -->
        <div v-if="!confirmationAccepted" class="mb-8">
          <h2 class="text-2xl font-bold text-primary mb-6 text-center">Class XI Admission Confirmation</h2>
          <p class="text-gray-700 mb-6 text-center">
            You are about to apply for admission to Class XI (ARTS & COMMERCE STREAM) for the academic session 2025-2026.
            <br>
            To proceed with your application, please confirm below.
          </p>
          
          <!-- Required Documents Section -->
          <div class="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 class="font-semibold text-primary mb-3">Documents Required</h3>
            <p class="text-gray-700 mb-3">Please ensure you have the following documents ready before proceeding:</p>
            
            <ul class="list-disc pl-5 space-y-1 text-gray-700 mb-4">
              <li>Madhyamik Pass Certificate/Mark Sheet</li>
              <li>Admit Card</li>
              <li>Registration Certificate</li>
              <li>Family Income Certificate</li>
              <li>Caste Certificate (if applicable)</li>
              <li>Aadhar Card</li>
              <li>Bank Pass Book</li>
            </ul>
            
            <p class="text-sm text-gray-600 italic">Note: You will need to submit these documents as part of your application process.</p>
          </div>
          
          <p class="text-gray-600 mb-6 text-sm text-center">
            Please have all required documents ready before proceeding with the application.
          </p>
          
          <div class="text-center">
            <button 
              @click="confirmationAccepted = true" 
              class="px-8 py-3 bg-primary hover:bg-blue-800 text-white font-bold rounded-md transition duration-300"
            >
              Proceed with Class XI Admission Application
            </button>
          </div>
        </div>

        <Form v-if="confirmationAccepted" @submit="submitForm" :validation-schema="schema" v-slot="{ errors, isSubmitting }">
          <!-- Application Reference -->
          <div class="mb-8 flex justify-between items-center">
            <h2 class="text-xl font-bold text-primary">ADMISSION FORM FOR CLASS XI</h2>
            <p class="text-sm text-gray-500">SL. No: {{ tempSerialNumber }}</p>
          </div>
          
          <p class="mb-4 text-sm text-center text-gray-600 font-medium">(TO BE FILLED IN BLOCK LETTERS)</p>
          
          <!-- Student Information -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Student Information</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="md:col-span-2">
                <label for="fullName" class="block text-gray-700 font-medium mb-2">Name of the Student*</label>
                <Field 
                  name="fullName" 
                  type="text" 
                  id="fullName"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.fullName}"
                />
                <ErrorMessage name="fullName" class="text-red-500 text-sm mt-1" />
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
                </Field>
                <ErrorMessage name="gender" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="category" class="block text-gray-700 font-medium mb-2">Category*</label>
                <Field 
                  as="select"
                  name="category" 
                  id="category"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.category}"
                >
                  <option value="">Select Category</option>
                  <option value="GENERAL">GENERAL</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="OBC">OBC</option>
                </Field>
                <ErrorMessage name="category" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="religion" class="block text-gray-700 font-medium mb-2">Religion*</label>
                <Field 
                  as="select"
                  name="religion" 
                  id="religion"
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
                </Field>
                <ErrorMessage name="religion" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="aadharNo" class="block text-gray-700 font-medium mb-2">Aadhar Number*</label>
                <Field 
                  name="aadharNo" 
                  type="text" 
                  id="aadharNo"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.aadharNo}"
                />
                <ErrorMessage name="aadharNo" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="studentMobile" class="block text-gray-700 font-medium mb-2">Mobile No. (Student)*</label>
                <Field 
                  name="studentMobile" 
                  type="tel" 
                  id="studentMobile"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.studentMobile}"
                />
                <ErrorMessage name="studentMobile" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="academicQualification" class="block text-gray-700 font-medium mb-2">Academic Qualification*</label>
                <Field 
                  name="academicQualification" 
                  type="text" 
                  id="academicQualification"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.academicQualification}"
                />
                <ErrorMessage name="academicQualification" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="passingYear" class="block text-gray-700 font-medium mb-2">Passing Year*</label>
                <Field 
                  name="passingYear" 
                  type="text" 
                  id="passingYear"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.passingYear}"
                />
                <ErrorMessage name="passingYear" class="text-red-500 text-sm mt-1" />
              </div>

              <div class="md:col-span-2">
                <label for="prevSchool" class="block text-gray-700 font-medium mb-2">Last School Attended*</label>
                <Field 
                  name="prevSchool" 
                  type="text" 
                  id="prevSchool"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary"
                  :class="{'border-red-500': errors.prevSchool}" 
                />
                <ErrorMessage name="prevSchool" class="text-red-500 text-sm mt-1" />
              </div>
            </div>
          </div>

          <!-- Parent/Guardian Information -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Parent Information</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="fatherName" class="block text-gray-700 font-medium mb-2">Father's Name*</label>
                <Field 
                  name="fatherName" 
                  type="text" 
                  id="fatherName"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.fatherName}"
                />
                <ErrorMessage name="fatherName" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="fatherOccupation" class="block text-gray-700 font-medium mb-2">Father's Occupation*</label>
                <Field 
                  name="fatherOccupation" 
                  type="text" 
                  id="fatherOccupation"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.fatherOccupation}"
                />
                <ErrorMessage name="fatherOccupation" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="motherName" class="block text-gray-700 font-medium mb-2">Mother's Name*</label>
                <Field 
                  name="motherName" 
                  type="text" 
                  id="motherName"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.motherName}"
                />
                <ErrorMessage name="motherName" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="motherOccupation" class="block text-gray-700 font-medium mb-2">Mother's Occupation*</label>
                <Field 
                  name="motherOccupation" 
                  type="text" 
                  id="motherOccupation"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.motherOccupation}"
                />
                <ErrorMessage name="motherOccupation" class="text-red-500 text-sm mt-1" />
              </div>

              <div class="md:col-span-2">
                <label for="annualIncome" class="block text-gray-700 font-medium mb-2">Annual Income of the Family*</label>
                <Field 
                  name="annualIncome" 
                  type="text" 
                  id="annualIncome"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.annualIncome}"
                />
                <ErrorMessage name="annualIncome" class="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label for="parentMobile" class="block text-gray-700 font-medium mb-2">Mobile No. (Parent)*</label>
                <Field 
                  name="parentMobile" 
                  type="tel" 
                  id="parentMobile"
                  class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                  :class="{'border-red-500': errors.parentMobile}"
                />
                <ErrorMessage name="parentMobile" class="text-red-500 text-sm mt-1" />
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

              <div class="md:col-span-2">
                <label for="address" class="block text-gray-700 font-medium mb-2">Permanent Address*</label>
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
                  I understand that any false statement may result in the denial of admission or subsequent dismissal.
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
        <div v-if="confirmationAccepted" class="mt-8 text-sm text-gray-500 border-t border-gray-200 pt-4">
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
  title: 'Class XI Application Form - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Apply for admission to Class XI (Arts & Commerce) at Nishkalanka Mata English School for the 2025-26 academic year' }
  ]
})

// Confirmation state
const confirmationAccepted = ref(false);

// Form submission state
const formSubmitted = ref(false);
const referenceNumber = ref('');

// Temporary serial number (would normally come from backend)
const tempSerialNumber = ref(Math.floor(1000 + Math.random() * 9000));

// Generate reference number
const generateReferenceNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `${year}-${random}`;
};

// Define validation schema using yup
const schema = yup.object({
  fullName: yup.string().required('Full name is required'),
  dob: yup.date().required('Date of birth is required').max(new Date(), 'Date cannot be in the future'),
  gender: yup.string().required('Please select a gender'),
  category: yup.string().required('Please select a category'),
  religion: yup.string().required('Please select a religion'),
  aadharNo: yup.string().required('Aadhar number is required').matches(/^\d{12}$/, 'Aadhar number must be 12 digits'),
  studentMobile: yup.string().required('Student\'s mobile number is required').matches(/^[0-9+\-\s()]*$/, 'Please enter a valid phone number'),
  academicQualification: yup.string().required('Academic qualification is required'),
  passingYear: yup.string().required('Passing year is required').matches(/^\d{4}$/, 'Please enter a valid year'),
  prevSchool: yup.string().required('Last school attended is required'),
  fatherName: yup.string().required('Father\'s name is required'),
  fatherOccupation: yup.string().required('Father\'s occupation is required'),
  motherName: yup.string().required('Mother\'s name is required'),
  motherOccupation: yup.string().required('Mother\'s occupation is required'),
  annualIncome: yup.string().required('Annual income is required'),
  parentMobile: yup.string().required('Parent\'s mobile number is required').matches(/^[0-9+\-\s()]*$/, 'Please enter a valid phone number'),
  email: yup.string().required('Email is required').email('Please enter a valid email'),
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
