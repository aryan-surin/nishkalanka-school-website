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
        
        <!-- Image Gallery -->
        <div class="mb-12">
          <h2 class="text-2xl font-bold text-primary mb-6">Event Gallery</h2>
          
          <!-- Primary Gallery Grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div 
              v-for="(img, index) in displayImages" 
              :key="index" 
              class="cursor-pointer"
              @click="openLightbox(index)"
            >
              <img 
                :src="img.src" 
                :alt="img.alt || `Sports Day Image ${index + 1}`" 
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
          
          <div class="relative">
            <img 
              :src="currentLightboxImage.src" 
              :alt="currentLightboxImage.alt" 
              class="max-h-[80vh] max-w-[90vw] object-contain"
              @click.stop 
            />
            <div class="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-center">
              {{ currentLightboxImage.alt || `Image ${currentImageIndex + 1} of ${displayImages.length}` }}
            </div>
          </div>
          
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
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useNewsStore } from '~/composables/useNewsStore';

const route = useRoute();
const newsId = route.params.id;

// Get the news store
const { getNewsItemById } = useNewsStore();

// Find the current news item based on ID
const newsItem = computed(() => {
  return getNewsItemById(newsId) || {
    id: '0',
    title: 'News Not Found',
    date: '',
    content: 'Sorry, the requested news article could not be found.',
    image: '/images/sports/sports1.jpg',
    images: []
  };
});

// Create computed property for displaying images
const displayImages = computed(() => {
  if (newsItem.value.title.includes('Sports Day')) {
    // For sports news, ensure we're using all images from the sports folder
    return newsItem.value.images;
  } else {
    // For other news, use the images as defined in the news item
    return newsItem.value.images;
  }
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
  return displayImages.value && displayImages.value.length > 1;
});

// Lightbox functionality
const isLightboxOpen = ref(false);
const currentImageIndex = ref(0);

const currentLightboxImage = computed(() => {
  if (!displayImages.value || displayImages.value.length === 0) {
    return { src: newsItem.value.image, alt: newsItem.value.title };
  }
  return displayImages.value[currentImageIndex.value];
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
  if (!displayImages.value || displayImages.value.length <= 1) return;
  currentImageIndex.value = (currentImageIndex.value + 1) % displayImages.value.length;
}

function prevImage() {
  if (!displayImages.value || displayImages.value.length <= 1) return;
  currentImageIndex.value = (currentImageIndex.value - 1 + displayImages.value.length) % displayImages.value.length;
}
</script>

<style scoped>
.prose img {
  @apply rounded-lg shadow-md mx-auto my-6;
}
</style>
