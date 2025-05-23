<template>
  <section class="py-16 bg-secondary">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-primary mb-2">Our Facilities</h2>
        <div class="w-24 h-1 bg-accent mx-auto mb-4"></div>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Modern facilities designed to enhance the learning experience
        </p>
      </div>
      
      <!-- Facilities Gallery -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <!-- Computer Lab -->
        <!-- <div class="group relative overflow-hidden rounded-lg shadow-md">
          <img src="/images/computer-lab.jpg" alt="Computer Lab" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
          <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <h3 class="font-bold text-xl mb-2">Computer Lab</h3>
            <p class="text-sm">
              State-of-the-art computer laboratory with high-speed internet access and the latest software for digital learning.
            </p>
          </div>
        </div> -->
        
        <!-- Science Lab -->
        <!-- <div class="group relative overflow-hidden rounded-lg shadow-md">
          <img src="/images/science-lab.jpg" alt="Science Lab" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
          <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <h3 class="font-bold text-xl mb-2">Science Lab</h3>
            <p class="text-sm">
              Fully equipped science laboratory with modern equipment for practical experiments and scientific research.
            </p>
          </div>
        </div> -->
        
        <!-- Library -->
        <div class="group relative overflow-hidden rounded-lg shadow-md">
          <img src="/images/NS4.jpg" alt="Library" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
          <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <h3 class="font-bold text-xl mb-2">Library</h3>
            <p class="text-sm">
              Extensive collection of books, magazines, and digital resources to promote reading and research skills.
            </p>
          </div>
        </div>
        
        <!-- Sports Complex -->
        <div class="group relative overflow-hidden rounded-lg shadow-md">
          <img src="/images/sports/sports3.jpg" alt="Sports Complex" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
          <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <h3 class="font-bold text-xl mb-2">Sports Complex</h3>
            <p class="text-sm">
              Comprehensive sports facilities including football field, basketball court, cricket pitch, and indoor games area.
            </p>
          </div>
        </div>
      </div>
      
      <!-- Additional Facilities -->
      <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white rounded-lg p-6 shadow-md">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 class="font-bold text-lg text-primary">Safe Transport</h3>
          </div>
          <p class="text-gray-600">
            Fleet of modern buses with GPS tracking and experienced drivers to ensure safe transportation of students.
          </p>
        </div>
        
        <div class="bg-white rounded-lg p-6 shadow-md">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 class="font-bold text-lg text-primary">Medical Center</h3>
          </div>
          <p class="text-gray-600">
            On-campus medical center with qualified staff to provide immediate medical attention when needed.
          </p>
        </div>
        
        <div class="bg-white rounded-lg p-6 shadow-md">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 class="font-bold text-lg text-primary">Smart Classrooms</h3>
          </div>
          <p class="text-gray-600">
            Digitally equipped classrooms with interactive smartboards and multimedia capabilities for enhanced teaching.
          </p>
        </div>
      </div>
      
      <div class="mt-12 text-center">
        <NuxtLink to="/facilities" class="inline-flex items-center bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-md shadow transition">
          Explore All Facilities
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
