<template>
  <div class="bg-primary rounded-lg shadow-md overflow-hidden">
    <div class="p-6 text-white h-full flex flex-col">
      <h3 class="font-bold text-xl border-b border-white/30 pb-4 mb-6">{{ title }}</h3>
      
      <div class="relative flex-grow overflow-hidden">
        <!-- Gradient Overlay for Top -->
        <div class="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-primary to-transparent z-10"></div>
        
        <!-- Scrollable Announcement List -->
        <div class="announcement-scroll h-64 overflow-hidden">
          <div 
            ref="scrollContent" 
            class="space-y-6 announcement-scroll-content"
          >
            <NuxtLink 
              v-for="announcement in visibleAnnouncements" 
              :key="announcement.id"
              :to="`/announcements/${announcement.id}`"
              class="block p-3 rounded-md transition-all hover:bg-white/10 cursor-pointer"
            >
              <div class="font-semibold mb-1 text-accent">{{ announcement.date }}</div>
              <h4 class="font-bold mb-1">{{ announcement.title }}</h4>
              <p class="text-sm text-white/80 line-clamp-2">{{ announcement.content }}</p>
            </NuxtLink>
          </div>
        </div>
        
        <!-- Gradient Overlay for Bottom -->
        <div class="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-primary to-transparent z-10"></div>
      </div>
      
      <div class="mt-6 text-center" v-if="viewAllLink">
        <NuxtLink :to="viewAllLink" class="inline-flex items-center bg-white/10 hover:bg-white/20 text-accent hover:text-white py-2 px-4 rounded-full transition-all">
          {{ viewAllText }}
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import { useAnnouncementsStore } from '~/composables/useAnnouncementsStore';

const props = defineProps({
  title: {
    type: String,
    default: 'Important Announcements'
  },
  viewAllLink: {
    type: String,
    default: '/announcements'
  },
  viewAllText: {
    type: String,
    default: 'View All Announcements'
  }
});

// Get announcements from the global store
const { getHighlightedAnnouncements } = useAnnouncementsStore();
const highlightedAnnouncements = getHighlightedAnnouncements();

// For the scrolling effect, we'll duplicate the announcements
const announcementsRepeated = computed(() => {
  // Repeat the announcements 3 times to ensure continuous scrolling
  return [...highlightedAnnouncements, ...highlightedAnnouncements, ...highlightedAnnouncements];
});

// Keep track of current visible announcements
const visibleAnnouncements = ref(announcementsRepeated.value);

// Reference to the scrollable content
const scrollContent = ref(null);
let scrollInterval = null;
let scrollPosition = 0;
const scrollSpeed = 0.5; // pixels per tick

// Auto-scroll functionality
const startAutoScroll = () => {
  scrollInterval = setInterval(() => {
    if (scrollContent.value) {
      scrollPosition += scrollSpeed;
      
      // If we've scrolled past the first set of announcements, reset to the beginning
      if (scrollPosition >= scrollContent.value.clientHeight / 3) {
        scrollPosition = 0;
      }
      
      scrollContent.value.style.transform = `translateY(-${scrollPosition}px)`;
    }
  }, 16); // Approx. 60 FPS
};

// Pause auto-scrolling
const pauseAutoScroll = () => {
  if (scrollInterval) {
    clearInterval(scrollInterval);
    scrollInterval = null;
  }
};

// Resume auto-scrolling
const resumeAutoScroll = () => {
  pauseAutoScroll();
  startAutoScroll();
};

// Initialize
onMounted(() => {
  if (scrollContent.value) {
    startAutoScroll();
  }
});

// Clean up
onBeforeUnmount(() => {
  pauseAutoScroll();
});
</script>

<style scoped>
.announcement-scroll {
  position: relative;
}

.announcement-scroll-content {
  transition: transform 0.1s linear;
}

/* Hover effects */
.announcement-scroll:hover .announcement-scroll-content {
  animation-play-state: paused;
}
</style>
