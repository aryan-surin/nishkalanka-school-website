<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">School Overview</h1>
        <p class="text-xl text-white text-center mt-4">
          Learn about our history, growth, and academic structure
        </p>
      </div>
    </div>

    <!-- Academic Information Section -->
    <section class="py-8 mb-12 bg-primary/5">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold text-primary mb-8 text-center">Academic Structure</h2>
          
          <!-- Classes Offered -->
          <div class="bg-white p-8 rounded-lg shadow-md mb-8">
            <h3 class="text-2xl font-bold text-primary mb-4">Classes Offered</h3>
            <div class="p-4 bg-primary/5 rounded-lg">
              <p class="text-xl font-medium text-center text-gray-800">Nursery (UKG) to Twelve (XII)</p>
            </div>
          </div>
          
          <!-- Board Recognition -->
          <div class="bg-white p-8 rounded-lg shadow-md">
            <h3 class="text-2xl font-bold text-primary mb-6">Recognition & Affiliation</h3>
            
            <div class="space-y-6">
              <div class="p-6 bg-primary/5 rounded-lg">
                <h4 class="text-xl font-bold text-primary mb-2">Classes 1 to 10</h4>
                <p class="text-lg text-gray-700">West Bengal Board of Secondary Education (W.B.B.S.E)</p>
              </div>
              
              <div class="p-6 bg-primary/5 rounded-lg">
                <h4 class="text-xl font-bold text-primary mb-2">Classes 11 to 12 (Arts & Commerce)</h4>
                <p class="text-lg text-gray-700">West Bengal Council of Higher Secondary Education (W.B.C.H.S.E)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- School History Section -->
    <section class="py-8 mb-12">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold text-primary mb-8 text-center">Our History</h2>
          
          <div class="bg-white p-8 rounded-lg shadow-md">
            <p class="text-gray-700 mb-6">
              Established in 1968, Nishkalanka Mata English School began with a vision to provide quality education to the children of our community. What started as a small institution has now grown into a renowned educational establishment.
            </p>
            
            <h3 class="text-xl font-bold text-primary mb-4">Growth & Development</h3>
            <p class="text-gray-700 mb-6">
              Over the decades, our school has expanded significantly, both in terms of infrastructure and academic offerings. From our humble beginnings, we've grown to offer a comprehensive education from nursery through higher secondary levels.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div class="bg-primary/5 p-4 rounded-lg">
                <h4 class="font-bold text-primary mb-2">Key Milestones</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-700">
                  <li>Established in 1968</li>
                  <li>Secondary recognition granted in 1975</li>
                  <li>Higher Secondary recognition in 1990</li>
                  <li>New campus inaugurated in 2005</li>
                  <li>Digital classrooms introduced in 2015</li>
                </ul>
              </div>
              
              <div class="bg-primary/5 p-4 rounded-lg">
                <h4 class="font-bold text-primary mb-2">Our Achievements</h4>
                <ul class="list-disc pl-5 space-y-2 text-gray-700">
                  <li>Consistent academic excellence with high pass rates</li>
                  <li>State-level recognition for co-curricular activities</li>
                  <li>Award for Best School Infrastructure 2018</li>
                  <li>Community service recognition from local government</li>
                  <li>Alumni in prestigious institutions across the country</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Navigation Links -->
    <div class="container mx-auto px-4 mb-12">
      <div class="max-w-4xl mx-auto flex flex-wrap justify-between items-center pt-8 border-t border-gray-200">
        <NuxtLink to="/about" class="flex items-center text-primary hover:text-accent transition">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to About
        </NuxtLink>
        
        <NuxtLink to="/about/mission-vision" class="flex items-center text-primary hover:text-accent transition">
          Mission & Vision
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
// Set page metadata
useHead({
  title: 'School Overview - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Learn about Nishkalanka Mata English School\'s history, growth, academic structure, and board affiliations.' }
  ]
})
</script>
