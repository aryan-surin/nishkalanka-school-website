<template>
  <div class="hero-section relative overflow-hidden">
    <!-- Background with stronger gradient overlay -->
    <div class="absolute inset-0 bg-gradient-to-r"></div>
    
    <!-- DaisyUI Carousel implementation -->
    <div class="absolute inset-0 z-0">
      <div class="carousel w-full h-full" ref="carouselRef">
        <!-- Carousel slides -->
        <div v-for="(slide, index) in slides" :key="index" :id="`slide${index+1}`" class="carousel-item relative w-full">
          <img 
            :src="slide.image" 
            class="w-full h-full object-cover" 
            :alt="slide.alt" 
            loading="lazy"
            @error="handleImageError(index)" 
          />
          <div v-if="imageErrors[index]" class="w-full h-full flex items-center justify-center bg-gray-200">
            <span class="text-gray-500 text-lg">Image could not be loaded</span>
          </div>
          <div class="absolute inset-0 bg-black opacity-20"></div>
        </div>
      </div>
      
      <!-- Carousel Navigation Controls -->
      <div class="absolute left-0 right-0 bottom-10 flex justify-center gap-2 z-20">
        <button 
          v-for="(_, index) in slides" 
          :key="index"
          @click="goToSlide(index)"
          :aria-label="`Go to slide ${index + 1}`"
          class="w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent"
          :class="currentSlideIndex === index ? 'bg-accent scale-125' : 'bg-white/50 hover:bg-white'"
        ></button>
      </div>
      
      <!-- Arrow Navigation -->
      <button 
        @click="prevSlide" 
        class="btn btn-circle absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white border-none"
        aria-label="Previous slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button 
        @click="nextSlide" 
        class="btn btn-circle absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white border-none"
        aria-label="Next slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
    
    <!-- Content with enhanced readability -->
    <div class="container mx-auto px-4 py-16 md:py-28 lg:py-32 relative z-20">
      <div class="max-w-3xl">
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-4 text-glow animate-fade-in">
          <span class="text-accent">Shaping</span> Tomorrow's Leaders Today
        </h1>
        <p class="text-xl text-white mb-8 max-w-2xl text-shadow leading-relaxed animate-fade-in animation-delay-200">
          Welcome to <span class="text-accent font-semibold">Nishkalanka Mata English School</span>, where we nurture young minds through quality education, 
          holistic development, and values that last a lifetime.
        </p>
        <div class="flex flex-wrap gap-4 animate-fade-in animation-delay-400">
          <!-- Sign in with Google (if not authenticated) -->
          <button
            v-if="!isAuthenticated"
            @click="handleSignIn"
            :disabled="authLoading"
            class="px-6 py-3 bg-white hover:bg-gray-50 text-gray-800 font-bold rounded-md transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg v-if="authLoading" class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <svg v-else class="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>{{ authLoading ? 'Signing in...' : 'Sign in with Google' }}</span>
          </button>

          <!-- Apply Now (if authenticated) -->
          <NuxtLink
            v-if="isAuthenticated"
            to="/admissions/apply"
            class="px-6 py-3 bg-accent hover:bg-accent/90 text-primary font-bold rounded-md transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
          >
            Apply for Admission
          </NuxtLink>

          <NuxtLink to="/about" class="px-6 py-3 bg-white hover:bg-secondary text-primary font-bold rounded-md transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white">
            Learn More
          </NuxtLink>
        </div>
      </div>
      
      <!-- Animated highlight elements -->
      <div class="absolute -bottom-16 -right-16 w-64 h-64 bg-accent/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div class="absolute top-10 -right-20 w-40 h-40 bg-accent/10 rounded-full filter blur-2xl animate-pulse animation-delay-2000"></div>
    </div>

    <!-- Stats banner -->
    <div class="bg-white/90 backdrop-blur-sm py-4 sm:py-6 relative z-20 shadow-md mt-auto">
      <div class="container mx-auto px-4">
        <div class="flex flex-wrap justify-around gap-y-3 text-center">
          <div class="w-1/2 sm:w-1/4 animate-count-up" data-target="18" data-suffix="+ Years">
            <div class="text-2xl md:text-3xl font-bold text-primary">18+ Years</div>
            <div class="text-sm md:text-base text-gray-600">Experience</div>
          </div>
          <div class="w-1/2 sm:w-1/4 animate-count-up" data-target="30" data-suffix="+">
            <div class="text-2xl md:text-3xl font-bold text-primary">30+</div>
            <div class="text-sm md:text-base text-gray-600">Expert Teachers</div>
          </div>
          <div class="w-1/2 sm:w-1/4 animate-count-up" data-target="500" data-suffix="+">
            <div class="text-2xl md:text-3xl font-bold text-primary">500+</div>
            <div class="text-sm md:text-base text-gray-600">Happy Students</div>
          </div>
          <div class="w-1/2 sm:w-1/4 animate-count-up" data-target="95" data-suffix="%">
            <div class="text-2xl md:text-3xl font-bold text-primary">95%</div>
            <div class="text-sm md:text-base text-gray-600">Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, reactive } from 'vue';
import { useAuth } from '~/composables/useAuth'

const { user, isAuthenticated, signInWithGoogle, initAuth, loading: authLoading } = useAuth()

// Handle sign in
const handleSignIn = async () => {
  await signInWithGoogle()
}

// Slide data
const slides = [
  { image: '/images/annual-meet/annual1.jpg', alt: 'guests image' },
  { image: '/images/sports/sports2.jpg', alt: 'student image' },
  { image: '/images/sports/sports16.jpg', alt: 'School Image 1' },
  { image: '/images/sports/sports17.jpg', alt: 'School Image 2' },
];

// Current slide tracking
const currentSlideIndex = ref(0);
const totalSlides = slides.length;
let autoplayInterval = null;
const carouselRef = ref(null);
const imageErrors = reactive(Array(slides.length).fill(false));

// Handle image loading errors
const handleImageError = (index) => {
  imageErrors[index] = true;
};

// Navigation functions
const nextSlide = () => {
  currentSlideIndex.value = (currentSlideIndex.value + 1) % totalSlides;
  navigateToSlide();
};

const prevSlide = () => {
  currentSlideIndex.value = (currentSlideIndex.value - 1 + totalSlides) % totalSlides;
  navigateToSlide();
};

const goToSlide = (index) => {
  currentSlideIndex.value = index;
  navigateToSlide();
};

const navigateToSlide = () => {
  if (carouselRef.value) {
    const slideWidth = carouselRef.value.clientWidth;
    const scrollPosition = slideWidth * currentSlideIndex.value;
    carouselRef.value.scrollTo({
      left: scrollPosition,
      behavior: 'smooth'
    });
  }
  resetAutoplay();
};

// Autoplay functionality
const startAutoplay = () => {
  autoplayInterval = setInterval(() => {
    nextSlide();
  }, 3000); // Changed from 5000ms to 3000ms (3 seconds) for faster slides
};

const resetAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval);
  }
  startAutoplay();
};

// Handle keyboard navigation
const handleKeyboardNav = (e) => {
  if (e.key === 'ArrowLeft') {
    prevSlide();
  } else if (e.key === 'ArrowRight') {
    nextSlide();
  }
};

// Handle touch events
let touchStartX = 0;
let touchEndX = 0;

const handleTouchStart = (e) => {
  touchStartX = e.touches[0].clientX;
};

const handleTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].clientX;
  handleSwipe();
};

const handleSwipe = () => {
  // Minimum swipe distance threshold
  const minSwipeDistance = 50;
  const swipeDistance = touchEndX - touchStartX;
  
  if (Math.abs(swipeDistance) > minSwipeDistance) {
    if (swipeDistance > 0) {
      prevSlide(); // Swipe right
    } else {
      nextSlide(); // Swipe left
    }
  }
};

// Stats counter animation
const animateCounters = () => {
  const counters = document.querySelectorAll('.animate-count-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const counterEl = el.querySelector('.text-primary');
        
        let count = 0;
        const duration = 2000; // 2 seconds
        const interval = Math.floor(duration / target);
        
        const counter = setInterval(() => {
          count++;
          counterEl.textContent = count + suffix;
          
          if (count >= target) {
            clearInterval(counter);
          }
        }, interval);
        
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
};

// Lifecycle hooks
onMounted(async () => {
  // Initialize auth state
  await initAuth()
  
  startAutoplay();
  
  // Update currentSlideIndex when user manually scrolls the carousel
  if (carouselRef.value) {
    carouselRef.value.addEventListener('scroll', () => {
      if (carouselRef.value) {
        const slideWidth = carouselRef.value.clientWidth;
        const scrollPosition = carouselRef.value.scrollLeft;
        const newIndex = Math.round(scrollPosition / slideWidth);
        
        if (newIndex !== currentSlideIndex.value) {
          currentSlideIndex.value = newIndex;
          resetAutoplay();
        }
      }
    });
    
    // Touch event listeners for mobile swipe
    carouselRef.value.addEventListener('touchstart', handleTouchStart, { passive: true });
    carouselRef.value.addEventListener('touchend', handleTouchEnd, { passive: true });
  }
  
  // Keyboard navigation
  window.addEventListener('keydown', handleKeyboardNav);
  
  // Animate stat counters when visible
  animateCounters();
});

onBeforeUnmount(() => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval);
  }
  
  window.removeEventListener('keydown', handleKeyboardNav);
  
  if (carouselRef.value) {
    carouselRef.value.removeEventListener('touchstart', handleTouchStart);
    carouselRef.value.removeEventListener('touchend', handleTouchEnd);
  }
});
</script>

<style scoped>
.hero-section {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.animation-delay-200 {
  animation-delay: 200ms;
}

.animation-delay-400 {
  animation-delay: 400ms;
}

.animation-delay-2000 {
  animation-delay: 2000ms;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.6;
  }
  50% {
    opacity: 0.8;
  }
}

.animate-pulse {
  animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.8s ease-out forwards;
}

/* Enhanced text styles for better readability */
.text-glow {
  text-shadow: 0 0 10px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5), 0 0 30px rgba(0,0,0,0.3);
  letter-spacing: 0.01em;
}

.text-shadow {
  text-shadow: 1px 1px 3px rgba(0,0,0,0.8);
}

.content-wrapper {
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Ensure carousel snap scrolling works well */
.carousel {
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

.carousel-item {
  scroll-snap-align: start;
}

/* Add focus styles for accessibility */
button:focus-visible, a:focus-visible {
  outline: 2px solid var(--accent-color, #38bdf8);
  outline-offset: 2px;
}

/* Make buttons more interactive */
.btn {
  position: relative;
  overflow: hidden;
}

.btn:after {
  content: "";
  background: rgba(255,255,255,0.2);
  display: block;
  position: absolute;
  border-radius: 50%;
  padding-top: 240%;
  padding-left: 240%;
  margin-top: -120%;
  margin-left: -120%;
  opacity: 0;
  transition: all 0.8s;
}

.btn:active:after {
  padding-top: 0;
  padding-left: 0;
  margin-top: 0;
  margin-left: 0;
  opacity: 1;
  transition: 0s;
}
</style>
