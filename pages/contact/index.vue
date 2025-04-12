<template>
  <div class="py-8">
    <!-- Page Header -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Contact Us</h1>
        <p class="text-xl text-white text-center mt-4">
          We'd love to hear from you. Get in touch with us.
        </p>
      </div>
    </div>

    <!-- Contact Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <!-- Contact Information -->
        <div>
          <h2 class="text-2xl font-bold text-primary mb-6">Get In Touch</h2>
          
          <div class="mb-8">
            <h3 class="text-lg font-bold mb-2">Address</h3>
            <p class="text-gray-700">{{ contactInfo.address.line1 }}</p>
            <p class="text-gray-700">{{ contactInfo.address.line2 }}</p>
          </div>
          
          <div class="mb-8">
            <h3 class="text-lg font-bold mb-2">Contact Information</h3>
            <p class="text-gray-700 mb-2">
              <span class="font-semibold">Phone:</span> {{ getPhonesFormatted() }}
            </p>
            <p class="text-gray-700 mb-2">
              <span class="font-semibold">Email:</span> {{ getEmailsFormatted() }}
            </p>
          </div>
          
          <div class="mb-8">
            <h3 class="text-lg font-bold mb-2">School Hours</h3>
            <p class="text-gray-700 mb-2">{{ contactInfo.schoolHours.weekdays }}</p>
            <p class="text-gray-700">{{ contactInfo.schoolHours.saturday }}</p>
          </div>
          
          <!-- Interactive Map with Specific Location and Directions -->
          <div class="rounded-lg h-64 w-full overflow-hidden shadow-lg">
            <a href="https://www.google.com/maps/dir//P829%2BP7W,+GH+Hospital+Road,+near+bihar+More,+Uttar+Bagdogra,+Bagdogra,+West+Bengal+734014/@26.7018481,88.2358105,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x39e448af2413a33d:0x6bdfb15c61d868ce!2m2!1d88.318212!2d26.7018719?entry=ttu" 
               target="_blank" 
               rel="noopener noreferrer" 
               title="Click to open directions in Google Maps">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57138.12003248939!2d88.23581053125!3d26.70184811548919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e448af2413a33d%3A0x6bdfb15c61d868ce!2sP829%2BP7W%2C%20GH%20Hospital%20Rd%2C%20near%20bihar%20More%2C%20Uttar%20Bagdogra%2C%20Bagdogra%2C%20West%20Bengal%20734014!5e0!3m2!1sen!2sin!4v1715137892345!5m2!1sen!2sin"
                width="100%" 
                height="100%" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
            </a>
          </div>
        </div>
        
        <!-- Contact Form with VeeValidate -->
        <div class="bg-white p-6 rounded-lg shadow-lg">
          <h2 class="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
          
          <Form @submit="submitForm" :validation-schema="schema" v-slot="{ errors, isSubmitting }">
            <div class="mb-4">
              <label for="name" class="block text-gray-700 font-medium mb-2">Full Name</label>
              <Field 
                name="name" 
                type="text" 
                id="name"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                :class="{'border-red-500': errors.name}"
                placeholder="Your Name"
              />
              <ErrorMessage name="name" class="text-red-500 text-sm mt-1" />
            </div>
            
            <div class="mb-4">
              <label for="email" class="block text-gray-700 font-medium mb-2">Email Address</label>
              <Field 
                name="email" 
                type="email" 
                id="email"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                :class="{'border-red-500': errors.email}"
                placeholder="your.email@example.com"
              />
              <ErrorMessage name="email" class="text-red-500 text-sm mt-1" />
            </div>
            
            <div class="mb-4">
              <label for="phone" class="block text-gray-700 font-medium mb-2">Phone Number</label>
              <Field 
                name="phone" 
                type="tel" 
                id="phone"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                placeholder="Your Phone Number"
              />
              <ErrorMessage name="phone" class="text-red-500 text-sm mt-1" />
            </div>
            
            <div class="mb-4">
              <label for="subject" class="block text-gray-700 font-medium mb-2">Subject</label>
              <Field 
                name="subject" 
                type="text" 
                id="subject"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                :class="{'border-red-500': errors.subject}"
                placeholder="Message Subject"
              />
              <ErrorMessage name="subject" class="text-red-500 text-sm mt-1" />
            </div>
            
            <div class="mb-6">
              <label for="message" class="block text-gray-700 font-medium mb-2">Your Message</label>
              <Field as="textarea"
                name="message" 
                id="message"
                rows="5" 
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary" 
                :class="{'border-red-500': errors.message}"
                placeholder="How can we help you?"
              />
              <ErrorMessage name="message" class="text-red-500 text-sm mt-1" />
            </div>
            
            <button 
              type="submit" 
              class="w-full bg-primary hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-md transition duration-300"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? 'Sending...' : 'Submit Message' }}
            </button>
            
            <div v-if="formSubmitted" class="mt-4 p-3 bg-green-100 text-green-700 rounded-md">
              Thank you for your message! We will get back to you shortly.
            </div>
          </Form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';
import { useContactInfo } from '@/composables/useContactInfo';

// Form submission state
const formSubmitted = ref(false);

// Define validation schema using yup
const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().required('Email is required').email('Please enter a valid email'),
  phone: yup.string().required('Phone number is required').matches(/^[0-9+\-\s()]*$/, 'Please enter a valid phone number'),
  subject: yup.string().required('Subject is required'),
  message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters')
});

// Form submission handler
const submitForm = async (values, actions) => {
  try {
    // Simulate API call with timeout
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted with values:', values);
    
    // Show success message
    formSubmitted.value = true;
    
    // Reset form
    actions.resetForm();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      formSubmitted.value = false;
    }, 5000);
    
  } catch (error) {
    console.error('Error submitting form:', error);
  }
};

const { contactInfo, formatPhoneForDisplay, formatEmailForDisplay, getPhonesFormatted, getEmailsFormatted } = useContactInfo();
</script>
