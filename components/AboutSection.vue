<template>
  <section class="py-16 bg-white">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-primary mb-2">About Our School</h2>
        <div class="w-24 h-1 bg-accent mx-auto mb-4"></div>
        <p class="text-gray-600 max-w-2xl mx-auto">Providing quality education since 1968</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 class="text-2xl font-bold text-primary mb-4">Our Vision</h3>
          <p class="text-gray-700 mb-6">
            To be a leading educational institution that nurtures future citizens with strong values,
            critical thinking skills, and a global perspective to contribute meaningfully to society.
          </p>
          
          <h3 class="text-2xl font-bold text-primary mb-4">Our Mission</h3>
          <p class="text-gray-700 mb-6">
            We strive to provide a supportive and challenging learning environment that encourages 
            students to realize their full potential through academic excellence, character development, 
            and community service.
          </p>
          
          <h3 class="text-2xl font-bold text-primary mb-4">Core Values</h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="flex items-center">
              <div class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="text-gray-700">Excellence</span>
            </div>
            <div class="flex items-center">
              <div class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="text-gray-700">Integrity</span>
            </div>
            <div class="flex items-center">
              <div class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="text-gray-700">Innovation</span>
            </div>
            <div class="flex items-center">
              <div class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="text-gray-700">Respect</span>
            </div>
          </div>
          
          <NuxtLink to="/about" class="mt-8 inline-flex items-center text-primary font-bold hover:underline">
            Learn More About Us
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>
        
        <div class="relative">
          <img src="/images/sports/sports15.jpg" alt="School Building" class="rounded-lg shadow-xl w-full h-auto object-cover" />
          <div class="absolute 
            -bottom-2 sm:-bottom-3 md:-bottom-6 
            -left-2 sm:-left-3 md:-left-6 
            w-16 sm:w-20 md:w-32 
            h-16 sm:h-20 md:h-32 
            bg-accent rounded-lg shadow-lg">
            <div class="w-full h-full flex items-center justify-center p-1 sm:p-2 md:p-4 text-center">
              <div>
                <div class="font-bold text-primary text-xs sm:text-sm md:text-xl">Est.</div>
                <div class="font-bold text-primary text-lg sm:text-xl md:text-3xl">1968</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
