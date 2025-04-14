<template>
  <section class="py-16 bg-secondary">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-primary mb-2">News & Announcements</h2>
        <div class="w-24 h-1 bg-accent mx-auto mb-4"></div>
        <p class="text-gray-600 max-w-2xl mx-auto">Stay updated with the latest happenings at our school</p>
      </div>
      
      <div class="mb-8">
        <!-- News Section with Horizontally Scrollable Cards -->
        <div class="flex flex-col md:flex-row md:items-start mb-8">
          <!-- News Cards Container - Horizontally Scrollable -->
          <div class="w-full md:w-2/3 mb-8 md:mb-0 md:pr-6">
            <div class="relative">
              <!-- Scroll Indicator Left -->
              <button 
                @click="scrollLeft" 
                class="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md z-10 transition-opacity duration-300"
                :class="{'opacity-0': isAtStart, 'opacity-100': !isAtStart}"
                aria-label="Scroll left"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <!-- Scroll Indicator Text -->
              <div class="flex justify-center mb-4 animate-pulse">
                <div class="flex items-center text-sm text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                  <span>Swipe for more news</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              
              <!-- Scrollable Container -->
              <div 
                ref="scrollContainer" 
                class="overflow-x-auto pb-4 hide-scrollbar scroll-smooth"
                @mouseenter="pauseAutoScroll"
                @mouseleave="resumeAutoScroll"
                @touchstart="pauseAutoScroll"
                @touchend="resumeAutoScroll"
                @scroll="checkScrollPosition"
              >
                <div class="flex space-x-6 min-w-max">
                  <NewsCard 
                    v-for="newsItem in newsItems" 
                    :key="newsItem.id"
                    :id="newsItem.id"
                    :image="newsItem.image"
                    :imageAlt="newsItem.imageAlt || newsItem.title"
                    :date="newsItem.date"
                    :title="newsItem.title"
                    :content="newsItem.content"
                    :images="newsItem.images"
                    :fullContent="newsItem.fullContent"
                    class="w-80 flex-shrink-0"
                  />
                </div>
              </div>
              
              <!-- Scroll Indicator Right -->
              <button 
                @click="scrollRight" 
                class="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md z-10 transition-opacity duration-300"
                :class="{'opacity-0': isAtEnd, 'opacity-100': !isAtEnd}"
                aria-label="Scroll right"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            <!-- View All News Button -->
            <div class="text-center mt-6">
              <NuxtLink to="/news" class="inline-flex items-center text-primary font-bold hover:underline">
                View All News
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </NuxtLink>
            </div>
          </div>
          
          <!-- Announcements Card -->
          <div class="w-full md:w-1/3">
            <AnnouncementsCard :announcements="announcements" />
          </div>
        </div>
      </div>
      
      <!-- Calendar Highlights -->
      <!-- <div class="mt-12 text-center">
        <NuxtLink to="/calendar" class="inline-flex items-center text-primary font-bold hover:underline">
          View School Calendar
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div> -->
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import NewsCard from './news/NewsCard.vue';
import AnnouncementsCard from './news/AnnouncementsCard.vue';
import { useNewsStore } from '~/composables/useNewsStore';

// Get news items from the global store
const { newsItems } = useNewsStore();

// Announcements data
const announcements = [
  {
    date: 'June 15, 2024',
    content: 'Summer vacation begins. School reopens on July 15, 2024.'
  },
  {
    date: 'May 25, 2024',
    content: 'Final examination results to be declared on our website.'
  },
  {
    date: 'May 20, 2024',
    content: 'Parent-teacher meeting for all classes.'
  }
];

// Auto-scrolling functionality
const scrollContainer = ref(null);
const autoScrollInterval = ref(null);
const isAtStart = ref(true);
const isAtEnd = ref(false);
const CARD_WIDTH = 338; // Width of card (320px) + spacing (18px)
const SCROLL_INTERVAL = 3000; // 3 seconds

// Start auto-scrolling
const startAutoScroll = () => {
  autoScrollInterval.value = setInterval(() => {
    if (scrollContainer.value) {
      const isNearEnd = scrollContainer.value.scrollLeft + scrollContainer.value.clientWidth >= 
                       scrollContainer.value.scrollWidth - CARD_WIDTH;
      
      if (isNearEnd) {
        // Reset to beginning when near end
        scrollContainer.value.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        // Scroll one card width
        scrollContainer.value.scrollBy({ left: CARD_WIDTH, behavior: 'smooth' });
      }
      
      // Check position after scrolling
      setTimeout(checkScrollPosition, 500);
    }
  }, SCROLL_INTERVAL);
};

// Pause auto-scrolling
const pauseAutoScroll = () => {
  if (autoScrollInterval.value) {
    clearInterval(autoScrollInterval.value);
    autoScrollInterval.value = null;
  }
};

// Resume auto-scrolling
const resumeAutoScroll = () => {
  pauseAutoScroll(); // Clear any existing interval first
  startAutoScroll();
};

// Manually scroll left
const scrollLeft = () => {
  pauseAutoScroll();
  if (scrollContainer.value) {
    scrollContainer.value.scrollBy({ left: -CARD_WIDTH, behavior: 'smooth' });
    setTimeout(resumeAutoScroll, 1000);
  }
};

// Manually scroll right
const scrollRight = () => {
  pauseAutoScroll();
  if (scrollContainer.value) {
    scrollContainer.value.scrollBy({ left: CARD_WIDTH, behavior: 'smooth' });
    setTimeout(resumeAutoScroll, 1000);
  }
};

// Check if at start or end of scrolling
const checkScrollPosition = () => {
  if (!scrollContainer.value) return;
  
  isAtStart.value = scrollContainer.value.scrollLeft <= 10;
  isAtEnd.value = scrollContainer.value.scrollLeft + scrollContainer.value.clientWidth >= 
                 scrollContainer.value.scrollWidth - 10;
};

// Initialize on component mount
onMounted(() => {
  if (scrollContainer.value) {
    checkScrollPosition();
    startAutoScroll();
    
    // Add resize listener to recheck position when window resizes
    window.addEventListener('resize', checkScrollPosition);
  }
});

// Clean up on component unmount
onBeforeUnmount(() => {
  pauseAutoScroll();
  window.removeEventListener('resize', checkScrollPosition);
});
</script>

<style scoped>
/* Hide scrollbar for Chrome, Safari and Opera */
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.hide-scrollbar {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}

/* Animation for the "Swipe for more" text */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
