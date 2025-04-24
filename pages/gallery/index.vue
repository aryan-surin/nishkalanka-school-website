<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Gallery</h1>
        <p class="text-xl text-white text-center mt-4">
          Explore our campus and activities through images
        </p>
      </div>
    </div>

    <!-- Gallery Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-6xl mx-auto">
        <!-- Filter Controls -->
        <div class="mb-8">
          <div class="flex flex-wrap justify-center gap-3">
            <button 
              @click="activeCategory = 'all'" 
              class="px-4 py-2 rounded-md text-sm font-medium transition-colors"
              :class="activeCategory === 'all' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'"
            >
              All
            </button>
            <button 
              v-for="category in categories" 
              :key="category.id"
              @click="activeCategory = category.id" 
              class="px-4 py-2 rounded-md text-sm font-medium transition-colors"
              :class="activeCategory === category.id ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'"
            >
              {{ category.name }}
            </button>
          </div>
        </div>

        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div 
            v-for="image in filteredImages" 
            :key="image.id"
            class="gallery-item relative overflow-hidden rounded-lg shadow-md aspect-square"
            @click="openLightbox(image.id)"
          >
            <img 
              :src="image.src" 
              :alt="image.alt" 
              class="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end">
              <div class="p-4 text-white">
                <h3 class="font-bold text-lg">{{ image.title }}</h3>
                <p v-if="image.description" class="text-sm text-white/80">{{ image.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Lightbox -->
        <div v-if="lightboxOpen" class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" @click="closeLightbox">
          <button 
            @click.stop="prevImage" 
            class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <div class="relative" @click.stop>
            <img 
              :src="currentImage.src" 
              :alt="currentImage.alt" 
              class="max-h-[80vh] max-w-[90vw] object-contain"
            />
            <div class="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-4">
              <h3 class="font-bold text-lg">{{ currentImage.title }}</h3>
              <p v-if="currentImage.description" class="text-sm text-white/80">{{ currentImage.description }}</p>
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
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

// Available categories
const categories = [
  { id: 'campus', name: 'Campus Views' },
  { id: 'academic', name: 'Academic Facilities' },
  { id: 'sports', name: 'Sports & Recreation' },
  { id: 'events', name: 'Events & Activities' }
];

// Active category filter
const activeCategory = ref('all');

// Gallery images data
const galleryImages = ref([
  // Campus Views
  { 
    id: 1, 
    src: '/images/NS1.jpg', 
    alt: 'School Building Front View',
    title: 'School Main Building', 
    description: 'The main building of Nishkalanka Mata English School',
    category: 'campus'
  },
  { 
    id: 2, 
    src: '/images/NS2.jpg', 
    alt: 'School Campus',
    title: 'Campus Overview', 
    description: 'Aerial view of our beautiful campus',
    category: 'campus'
  },
  { 
    id: 3, 
    src: '/images/NS3.jpg', 
    alt: 'School Entrance',
    title: 'School Entrance', 
    description: 'The welcoming entrance to our institution',
    category: 'campus'
  },
  { 
    id: 4, 
    src: '/images/NS4.jpg', 
    alt: 'Administrative Block',
    title: 'Administrative Block', 
    description: 'Where our administrative operations take place',
    category: 'campus'
  },
  
  // Academic Facilities
  { 
    id: 5, 
    src: '/images/classroom.jpg', 
    alt: 'Modern Classroom',
    title: 'Smart Classroom', 
    description: 'Equipped with the latest teaching technology',
    category: 'academic'
  },
  { 
    id: 6, 
    src: '/images/science-lab.jpg', 
    alt: 'Science Laboratory',
    title: 'Science Laboratory', 
    description: 'Where students perform hands-on experiments',
    category: 'academic'
  },
  { 
    id: 7, 
    src: '/images/library.jpg', 
    alt: 'School Library',
    title: 'Library', 
    description: 'A vast collection of books and digital resources',
    category: 'academic'
  },
  { 
    id: 8, 
    src: '/images/computer-lab.jpg', 
    alt: 'Computer Laboratory',
    title: 'Computer Lab', 
    description: 'Students learning digital skills and programming',
    category: 'academic'
  },
  
  // Sports & Recreation
  { 
    id: 9, 
    src: '/images/sports.jpg', 
    alt: 'Sports Ground',
    title: 'Sports Complex', 
    description: 'Multi-purpose sports facility for various activities',
    category: 'sports'
  },
  { 
    id: 10, 
    src: '/images/NS2.jpg', 
    alt: 'Outdoor Play Area',
    title: 'Playground', 
    description: 'Outdoor recreation area for students',
    category: 'sports'
  },
  
  // Events & Activities (using existing images as placeholders)
  { 
    id: 11, 
    src: '/images/NS1.jpg', 
    alt: 'Annual Day Celebration',
    title: 'Annual Day Function', 
    description: 'Students performing at our annual day celebration',
    category: 'events'
  },
  { 
    id: 12, 
    src: '/images/NS3.jpg', 
    alt: 'Science Exhibition',
    title: 'Science Exhibition', 
    description: 'Students showcasing their scientific projects',
    category: 'events'
  },
  { 
    id: 13, 
    src: '/images/NS4.jpg', 
    alt: 'Cultural Program',
    title: 'Cultural Program', 
    description: 'Celebrating diversity through cultural performances',
    category: 'events'
  },
  
  // Events and Activity - Annual Meet Images
  { 
    id: 'annual-meet-1', 
    src: '/images/annual-meet/annual1.jpg', 
    alt: 'Opening ceremony of Annual Meet',
    category: 'events'
  },
  { 
    id: 'annual-meet-2', 
    src: '/images/annual-meet/annual2.jpg', 
    alt: 'Cultural performance by students',
    category: 'events'
  },
  { 
    id: 'annual-meet-3', 
    src: '/images/annual-meet/annual3.jpg', 
    alt: 'Educational exhibitions',
    category: 'events'
  },
  { 
    id: 'annual-meet-4', 
    src: '/images/annual-meet/annual4.jpg', 
    alt: 'Parents and guests at the Annual Meet',
    category: 'events'
  },
  { 
    id: 'annual-meet-5', 
    src: '/images/annual-meet/annual5.jpg', 
    alt: 'Award ceremony during Annual Meet',
    category: 'events'
  },
  { 
    id: 'annual-meet-6', 
    src: '/images/annual-meet/annual6.jpg', 
    alt: 'Alumni sharing their experiences',
    category: 'events'
  },
  { 
    id: 'annual-meet-7', 
    src: '/images/annual-meet/annual7.jpg', 
    alt: 'Students performing a dance',
    category: 'events'
  },
  { 
    id: 'annual-meet-8', 
    src: '/images/annual-meet/annual8.jpg', 
    alt: 'Drama performance by students',
    category: 'events'
  },
  { 
    id: 'annual-meet-9', 
    src: '/images/annual-meet/annual9.jpg', 
    alt: 'Art exhibition at Annual Meet',
    category: 'events'
  },
  { 
    id: 'annual-meet-10', 
    src: '/images/annual-meet/annual10.jpg', 
    alt: 'Closing ceremony of Annual Meet',
    category: 'events'
  },
  { 
    id: 'annual-meet-11', 
    src: '/images/annual-meet/annual11.jpg', 
    alt: 'Group photo of students and teachers',
    category: 'events'
  },
  { 
    id: 'annual-meet-12', 
    src: '/images/annual-meet/annual12.jpg', 
    alt: 'Guests enjoying the performances',
    category: 'events'
  },
  
  // Events and Activity - Sports Images
  { 
    id: 'sports-1', 
    src: '/images/sports/sports1.jpg', 
    alt: 'Students participating in races',
    category: 'events'
  },
  { 
    id: 'sports-2', 
    src: '/images/sports/sports2.jpg', 
    alt: 'Medal ceremony at Sports Day',
    category: 'events'
  },
  { 
    id: 'sports-3', 
    src: '/images/sports/sports3.jpg', 
    alt: 'Sports Day march past',
    category: 'events'
  },
  { 
    id: 'sports-4', 
    src: '/images/sports/sports4.jpg', 
    alt: 'Students showing their medals',
    category: 'events'
  },
  { 
    id: 'sports-5', 
    src: '/images/sports/sports5.jpg', 
    alt: 'Chief Guest addressing the students',
    category: 'events'
  },
  
  // Sports Category - Sports Images
  { 
    id: 'sports-cat-1', 
    src: '/images/sports/sports1.jpg', 
    alt: 'Students participating in races',
    category: 'sports'
  },
  { 
    id: 'sports-cat-2', 
    src: '/images/sports/sports2.jpg', 
    alt: 'Medal ceremony at Sports Day',
    category: 'sports'
  },
  { 
    id: 'sports-cat-3', 
    src: '/images/sports/sports3.jpg', 
    alt: 'Sports Day march past',
    category: 'sports'
  },
  { 
    id: 'sports-cat-4', 
    src: '/images/sports/sports4.jpg', 
    alt: 'Students showing their medals',
    category: 'sports'
  },
  { 
    id: 'sports-cat-5', 
    src: '/images/sports/sports5.jpg', 
    alt: 'Chief Guest addressing the students',
    category: 'sports'
  }
]);

// Filter images based on active category
const filteredImages = computed(() => {
  if (activeCategory.value === 'all') {
    return galleryImages.value;
  }
  return galleryImages.value.filter(image => image.category === activeCategory.value);
});

// Lightbox functionality
const lightboxOpen = ref(false);
const currentImageId = ref(null);

// Get current image data
const currentImage = computed(() => {
  return galleryImages.value.find(img => img.id === currentImageId.value) || galleryImages.value[0];
});

// Open lightbox with a specific image
const openLightbox = (imageId) => {
  currentImageId.value = imageId;
  lightboxOpen.value = true;
  document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
};

// Close lightbox
const closeLightbox = () => {
  lightboxOpen.value = false;
  document.body.style.overflow = ''; // Restore scrolling
};

// Navigate to next image in lightbox
const nextImage = () => {
  const currentIndex = galleryImages.value.findIndex(img => img.id === currentImageId.value);
  const nextIndex = (currentIndex + 1) % galleryImages.value.length;
  currentImageId.value = galleryImages.value[nextIndex].id;
};

// Navigate to previous image in lightbox
const prevImage = () => {
  const currentIndex = galleryImages.value.findIndex(img => img.id === currentImageId.value);
  const prevIndex = (currentIndex - 1 + galleryImages.value.length) % galleryImages.value.length;
  currentImageId.value = galleryImages.value[prevIndex].id;
};

// Set page metadata
useHead({
  title: 'Gallery - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Explore the campus, facilities, and activities at Nishkalanka Mata English School through our photo gallery.' }
  ]
});
</script>

<style scoped>
.gallery-item {
  cursor: pointer;
  transition: transform 0.3s ease;
}
.gallery-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
</style>
