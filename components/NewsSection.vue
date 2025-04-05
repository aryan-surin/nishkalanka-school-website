<template>
  <section class="py-16 bg-secondary">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-primary mb-2">News & Announcements</h2>
        <div class="w-24 h-1 bg-accent mx-auto mb-4"></div>
        <p class="text-gray-600 max-w-2xl mx-auto">Stay updated with the latest happenings at our school</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- News Card 1 -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="/images/NS1.jpg" alt="Annual Day Celebration" class="w-full h-48 object-cover" />
          <div class="p-6">
            <div class="text-accent font-semibold mb-2">May 15, 2024</div>
            <h3 class="font-bold text-xl text-primary mb-3">Annual Day Celebration</h3>
            <p class="text-gray-600 mb-4 line-clamp-3">
              Our school's Annual Day celebration was a grand success with outstanding performances by students across all grades.
              The chief guest, Dr. Rajesh Sharma, praised the students' talents and dedication.
            </p>
            <a href="#" class="text-primary font-bold hover:underline inline-flex items-center">
              Read More
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
        
        <!-- News Card 2 -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="/images/NS3.jpg" alt="Science Exhibition" class="w-full h-48 object-cover" />
          <div class="p-6">
            <div class="text-accent font-semibold mb-2">April 28, 2024</div>
            <h3 class="font-bold text-xl text-primary mb-3">Inter-School Science Exhibition</h3>
            <p class="text-gray-600 mb-4 line-clamp-3">
              Our students showcased their scientific talents at the Inter-School Science Exhibition and won the first prize for their 
              innovative project on sustainable energy solutions.
            </p>
            <a href="#" class="text-primary font-bold hover:underline inline-flex items-center">
              Read More
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
        
        <!-- Announcements Card -->
        <div class="bg-primary rounded-lg shadow-md overflow-hidden">
          <div class="p-6 text-white h-full flex flex-col">
            <h3 class="font-bold text-xl border-b border-white/30 pb-4 mb-6">Important Announcements</h3>
            
            <div class="space-y-6 flex-grow">
              <div>
                <div class="font-semibold mb-1">June 15, 2024</div>
                <p>Summer vacation begins. School reopens on July 15, 2024.</p>
              </div>
              
              <div>
                <div class="font-semibold mb-1">May 25, 2024</div>
                <p>Final examination results to be declared on our website.</p>
              </div>
              
              <div>
                <div class="font-semibold mb-1">May 20, 2024</div>
                <p>Parent-teacher meeting for all classes.</p>
              </div>
            </div>
            
            <div class="mt-6">
              <NuxtLink to="/news" class="inline-block text-accent hover:underline">
                View All Announcements
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Calendar Highlights -->
      <div class="mt-12 text-center">
        <NuxtLink to="/calendar" class="inline-flex items-center text-primary font-bold hover:underline">
          View School Calendar
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
