<template>
  <div>
    <!-- Header Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Admission Application</h1>
        <p class="text-xl text-white text-center mt-4">
          Class XI Admissions for the Academic Year 2025-2026
        </p>
        <p class="text-lg text-white text-center mt-2">
          Class XI (WBCHSE -H.S. CODE-207182) ARTS & COMMERCE STREAM
        </p>
      </div>
    </div>

    <!-- Admission Notice Content -->
    <div class="container mx-auto px-4 py-8 mb-12">
      <div class="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <!-- Notice Icon -->
        <div class="flex justify-center mb-6">
          <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
        
        <h2 class="text-2xl font-bold text-primary mb-4 text-center">Online Admission Process Temporarily Unavailable</h2>
        
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <p class="text-blue-700">
            Our online admission application system is currently under maintenance. We apologize for any inconvenience this may cause.
          </p>
        </div>
        
        <p class="text-gray-700 mb-6">
          To apply for admission to Class XI (Arts & Commerce) for the academic year 2025-2026, please visit or contact our school office directly. Our administrative staff will assist you with the application process and provide all necessary information.
        </p>
        
        <div class="bg-gray-50 p-6 rounded-lg mb-6">
          <h3 class="text-lg font-bold text-primary mb-3">Contact Information:</h3>
          
          <div class="space-y-3">
            <div class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary mt-0.5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div>
                <p class="font-semibold">Phone:</p>
                <p>7001042366, 8016540051</p>
              </div>
            </div>
            
            <div class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary mt-0.5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <p class="font-semibold">Visit Us:</p>
                <p>Administrative Office, Nishkalanka Mata English School</p>
                <p>Monday to Friday: 9:00 AM - 2:00 PM</p>
                <p>Saturday: 9:00 AM - 12:00 PM</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="flex flex-wrap justify-center gap-4">
          <NuxtLink to="/admissions/details" class="px-5 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition">
            View Admission Details
          </NuxtLink>
          
          <NuxtLink to="/contact" class="px-5 py-2 bg-accent hover:bg-accent/90 text-primary font-medium rounded-md transition">
            Contact Us
          </NuxtLink>
        </div>
        
        <p class="mt-6 text-sm text-gray-500 text-center">
          Thank you for your interest in Nishkalanka Mata English School. We look forward to welcoming you to our institution.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
// Set page metadata
useHead({
  title: 'Class XI Admissions - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Information about admission to Class XI (Arts & Commerce) at Nishkalanka Mata English School for the 2025-26 academic year' }
  ]
});
</script>
