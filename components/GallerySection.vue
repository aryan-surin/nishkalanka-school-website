<template>
  <section class="py-16 bg-white">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-primary mb-2">Campus Gallery</h2>
        <div class="w-24 h-1 bg-accent mx-auto mb-4"></div>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Explore our campus and facilities through images
        </p>
      </div>
      
      <!-- Gallery Preview -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <div v-for="(image, index) in featuredImages" :key="index" class="group relative overflow-hidden rounded-lg shadow-md h-64">
          <img :src="image.src" :alt="image.alt" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <h3 class="font-bold text-xl mb-2">{{ image.title }}</h3>
            <p class="text-sm">{{ image.description }}</p>
          </div>
        </div>
      </div>
      
      <div class="text-center">
        <NuxtLink to="/gallery" class="inline-flex items-center bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-md shadow transition">
          View Full Gallery
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
// Featured images for homepage preview
const featuredImages = [
  {
    src: '/images/NS1.jpg',
    alt: 'School Building',
    title: 'Campus View',
    description: 'Our main building with modern architecture'
  },
  {
    src: '/images/classroom.jpg',
    alt: 'Modern Classroom',
    title: 'Smart Classrooms',
    description: 'Technology-enabled learning environments'
  },
  {
    src: '/images/library.jpg',
    alt: 'School Library',
    title: 'Library',
    description: 'Extensive collection of books and resources'
  },
  {
    src: '/images/sprots/sports6.jpg',
    alt: 'Sports Ground',
    title: 'Sports Facilities',
    description: 'Promoting physical fitness and team spirit'
  }
];
</script>
