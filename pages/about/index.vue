<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">About Our School</h1>
        <p class="text-xl text-white text-center mt-4">
          Excellence in education since 1968
        </p>
      </div>
    </div>

    <!-- About Overview -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl font-bold text-primary mb-6 text-center">Welcome to Nishkalanka Mata English School</h2>
        <p class="text-gray-700 mb-6 text-lg">
          Founded in 1968, Nishkalanka Mata English School has established itself as a leading educational institution
          committed to academic excellence and holistic development. Our school provides a nurturing environment where
          students can grow intellectually, emotionally, and socially.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <img src="/images/NS4.jpg" alt="School Building" class="rounded-lg shadow-lg w-full h-auto object-cover" />
          <div>
            <h3 class="text-2xl font-bold text-primary mb-4">Our Philosophy</h3>
            <p class="text-gray-700 mb-4">
              At Nishkalanka Mata English School, we believe that education goes beyond academic achievement. We focus on 
              developing well-rounded individuals who are prepared to face the challenges of the future with confidence,
              knowledge, and compassion.
            </p>
            <p class="text-gray-700">
              Our dedicated faculty members and state-of-the-art facilities create an ideal learning environment that 
              fosters curiosity, creativity, and critical thinking. We combine traditional values with modern teaching 
              methodologies to provide a comprehensive educational experience.
            </p>
          </div>
        </div>
      </div>

      <!-- About Section Links -->
      <div class="py-12 bg-secondary rounded-lg">
        <div class="container mx-auto px-4">
          <h2 class="text-2xl font-bold text-primary mb-8 text-center">Learn More About Us</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Principal's Message Card -->
            <div class="bg-white p-6 rounded-lg shadow-md transition hover:shadow-xl">
              <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary mb-2 text-center">Principal's Message</h3>
              <p class="text-gray-600 text-center mb-4">A warm welcome from our principal with insights into our educational philosophy.</p>
              <div class="text-center">
                <NuxtLink to="/about/principals-message" class="inline-block text-accent hover:underline font-bold">
                  Read Message
                </NuxtLink>
              </div>
            </div>
            
            <!-- Mission & Vision Card -->
            <div class="bg-white p-6 rounded-lg shadow-md transition hover:shadow-xl">
              <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary mb-2 text-center">Mission & Vision</h3>
              <p class="text-gray-600 text-center mb-4">Our guiding principles and aspirations that shape our educational approach.</p>
              <div class="text-center">
                <NuxtLink to="/about/mission-vision" class="inline-block text-accent hover:underline font-bold">
                  Learn More
                </NuxtLink>
              </div>
            </div>
            
            <!-- Infrastructure Card -->
            <div class="bg-white p-6 rounded-lg shadow-md transition hover:shadow-xl">
              <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary mb-2 text-center">Infrastructure</h3>
              <p class="text-gray-600 text-center mb-4">Our modern facilities designed to provide an optimal learning environment.</p>
              <div class="text-center">
                <NuxtLink to="/about/infrastructure" class="inline-block text-accent hover:underline font-bold">
                  View Facilities
                </NuxtLink>
              </div>
            </div>
            
            <!-- FAQ Card -->
            <div class="bg-white p-6 rounded-lg shadow-md transition hover:shadow-xl">
              <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-primary mb-2 text-center">Frequently Asked Questions</h3>
              <p class="text-gray-600 text-center mb-4">Answers to common questions about our school and programs.</p>
              <div class="text-center">
                <NuxtLink to="/about/faq" class="inline-block text-accent hover:underline font-bold">
                  View FAQs
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Call to Action -->
      <div class="max-w-3xl mx-auto mt-16 text-center">
        <h3 class="text-2xl font-bold text-primary mb-4">Visit Our School</h3>
        <p class="text-gray-700 mb-6">
          We invite you to visit our campus and see firsthand what makes Nishkalanka Mata English School special.
          Schedule a tour or contact our admissions office to learn more about joining our community.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <NuxtLink to="/contact" class="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-md shadow transition">
            Contact Us
          </NuxtLink>
          <NuxtLink to="/admissions/details" class="bg-accent hover:bg-yellow-500 text-primary px-6 py-3 rounded-md shadow transition">
            Apply Now
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Set page metadata
useHead({
  title: 'About - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Learn about Nishkalanka Mata English School, our mission, vision, infrastructure, and educational philosophy.' }
  ]
})
</script>
