<template>
  <div>
    <!-- Hero Section with Primary Image -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-40"></div>
      <div 
        class="absolute inset-0 bg-center bg-cover" 
        :style="{ backgroundImage: `url(${newsItem.image})` }"
      ></div>
      <div class="container mx-auto px-4 relative z-10">
        <div class="text-accent font-semibold mb-2">{{ newsItem.date }}</div>
        <h1 class="text-4xl font-bold text-white text-center">{{ newsItem.title }}</h1>
      </div>
    </div>

    <!-- News Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Content Section -->
        <div class="bg-white p-8 rounded-lg shadow-md mb-8">
          <div class="prose prose-lg max-w-none">
            <p v-if="newsItem.fullContent" v-html="newsItem.fullContent"></p>
            <p v-else class="text-gray-700">{{ newsItem.content }}</p>
          </div>
        </div>
        
        <!-- Image Gallery (if multiple images) -->
        <div v-if="hasMultipleImages" class="mb-12">
          <h2 class="text-2xl font-bold text-primary mb-6">Event Gallery</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div 
              v-for="(img, index) in newsItem.images" 
              :key="index" 
              class="cursor-pointer"
              @click="openLightbox(index)"
            >
              <img 
                :src="img.src" 
                :alt="img.alt || `Image ${index + 1}`" 
                class="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              />
            </div>
          </div>
        </div>
        
        <!-- Image Lightbox -->
        <div 
          v-if="isLightboxOpen" 
          class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          @click="closeLightbox"
        >
          <button 
            @click.stop="prevImage" 
            class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <img 
            :src="currentLightboxImage.src" 
            :alt="currentLightboxImage.alt" 
            class="max-h-[80vh] max-w-[90vw] object-contain"
            @click.stop 
          />
          
          <button 
            @click.stop="nextImage" 
            class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          <button 
            @click.stop="closeLightbox" 
            class="absolute top-4 right-4 bg-white/20 hover:bg-white/30 rounded-full p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Navigation links -->
        <div class="flex justify-between items-center pt-8 border-t border-gray-200">
          <NuxtLink to="/news" class="flex items-center text-primary hover:text-accent transition">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to News
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const newsId = route.params.id;

// In a real app, this would likely come from an API or store
// For this example, we'll use mock data
const newsItems = [
  {
    id: '1',
    title: 'Annual Day Celebration',
    date: 'May 15, 2024',
    content: 'Our school\'s Annual Day celebration was a grand success with outstanding performances by students across all grades. The chief guest, Fr. Columbus, praised the students\' talents and dedication.',
    image: '/images/NS1.jpg',
    images: [
      { src: '/images/NS1.jpg', alt: 'Students performing on stage' },
      { src: '/images/NS2.jpg', alt: 'Award ceremony' },
      { src: '/images/NS3.jpg', alt: 'Group photo of participants' }
    ],
    fullContent: `
      <p class="mb-4">Our school's Annual Day celebration on May 15, 2024, was a resounding success, showcasing the incredible talents of our students across all grades. The event, themed "Unity in Diversity," brought together our entire school community for an evening of outstanding performances.</p>
      
      <p class="mb-4">The program began with a traditional lamp-lighting ceremony, followed by a welcome address from our Principal, Fr. Columbus. The cultural program featured classical and folk dances, musical performances, skits, and a special choir presentation that captivated the audience.</p>
      
      <p class="mb-4">The highlight of the evening was the magnificent dance drama that portrayed the rich cultural heritage of India. Students from classes 9 and 10 delivered a powerful message about environmental conservation through their thought-provoking skit.</p>
      
      <p class="mb-4">Our chief guest, Fr. Columbus, praised the students' talents and dedication in his address. He emphasized the importance of co-curricular activities in the holistic development of students and commended the school for providing a platform for students to showcase their abilities.</p>
      
      <p class="mb-4">The Annual Day also included an award ceremony, recognizing outstanding achievements in academics, sports, and extracurricular activities. The event concluded with a vote of thanks and the national anthem.</p>
      
      <p>Parents and guests expressed their appreciation for the well-organized event and the high quality of performances. The success of the Annual Day celebration is a testament to the hard work and commitment of our students, teachers, and staff members.</p>
    `
  },
  {
    id: '2',
    title: 'Inter-School Science Exhibition',
    date: 'April 28, 2024',
    content: 'Our students showcased their scientific talents at the Inter-School Science Exhibition and won the first prize for their innovative project on sustainable energy solutions.',
    image: '/images/NS3.jpg',
    images: [
      { src: '/images/NS3.jpg', alt: 'Science project display' },
      { src: '/images/NS4.jpg', alt: 'Students explaining their project' },
      { src: '/images/NS2.jpg', alt: 'Award ceremony' }
    ],
    fullContent: `
      <p class="mb-4">The Inter-School Science Exhibition held on April 28, 2024, at the City Convention Center was a remarkable event where our students demonstrated their scientific acumen and innovative thinking. The theme of this year's exhibition was "Science for Sustainable Future," focusing on solutions to contemporary environmental challenges.</p>
      
      <p class="mb-4">Our school was represented by a team of six students from classes 9 and 11, who presented three projects in different categories. The highlight was the project on "Solar-Powered Water Purification System" developed by Rahul Sharma and Priya Patel from Class 11, which won the first prize in the Innovation category.</p>
      
      <p class="mb-4">Their project featured a cost-effective water purification system powered entirely by solar energy, designed to address water scarcity issues in rural areas. The judges were particularly impressed by the practical application and the detailed research behind the project.</p>
      
      <p class="mb-4">Other notable projects from our school included "Biodegradable Plastic Alternatives" by Aman Gupta and Neha Singh, and "Smart Agriculture Monitoring System" by Vikram Verma and Anjali Mishra, both of which received honorable mentions.</p>
      
      <p class="mb-4">A total of 15 schools participated in the exhibition, making the competition fierce and the achievement even more significant. Our school's success is attributed to the guidance of our dedicated science teachers, especially Mr. Rajesh Kumar and Mrs. Sunita Gupta, who mentored the students throughout their project development.</p>
      
      <p>The exhibition not only provided a platform for students to showcase their talents but also fostered a spirit of scientific inquiry and innovation. The experience has motivated our students to pursue further research in their respective areas of interest.</p>
    `
  }
  // Add more news items as needed
];

// Find the current news item based on ID
const newsItem = computed(() => {
  return newsItems.find(item => item.id === newsId) || {
    id: '0',
    title: 'News Not Found',
    date: '',
    content: 'Sorry, the requested news article could not be found.',
    image: '/images/NS1.jpg',
    images: []
  };
});

// Set page metadata
useHead({
  title: `${newsItem.value.title} - Nishkalanka Mata English School`,
  meta: [
    { name: 'description', content: newsItem.value.content }
  ]
});

// Check if there are multiple images for gallery
const hasMultipleImages = computed(() => {
  return newsItem.value.images && newsItem.value.images.length > 1;
});

// Lightbox functionality
const isLightboxOpen = ref(false);
const currentImageIndex = ref(0);

const currentLightboxImage = computed(() => {
  if (!newsItem.value.images || newsItem.value.images.length === 0) {
    return { src: newsItem.value.image, alt: newsItem.value.title };
  }
  return newsItem.value.images[currentImageIndex.value];
});

function openLightbox(index) {
  currentImageIndex.value = index;
  isLightboxOpen.value = true;
  // Prevent scrolling when lightbox is open
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  isLightboxOpen.value = false;
  // Restore scrolling
  document.body.style.overflow = '';
}

function nextImage() {
  if (!newsItem.value.images || newsItem.value.images.length <= 1) return;
  currentImageIndex.value = (currentImageIndex.value + 1) % newsItem.value.images.length;
}

function prevImage() {
  if (!newsItem.value.images || newsItem.value.images.length <= 1) return;
  currentImageIndex.value = (currentImageIndex.value - 1 + newsItem.value.images.length) % newsItem.value.images.length;
}
</script>

<style scoped>
.prose img {
  @apply rounded-lg shadow-md mx-auto my-6;
}
</style>
