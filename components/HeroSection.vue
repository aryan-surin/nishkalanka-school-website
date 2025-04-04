<template>
  <div class="hero-section relative overflow-hidden">
    <!-- Background with stronger gradient overlay -->
    <div class="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/85 z-10"></div>
    
    <!-- DaisyUI Carousel implementation -->
    <div class="absolute inset-0 z-0">
      <div class="carousel w-full h-full">
        <!-- Carousel slides -->
        <div id="slide1" class="carousel-item relative w-full">
          <img src="/images/NS1.jpg" class="w-full h-full object-cover" alt="School Image 1" />
          <div class="absolute inset-0 bg-black opacity-20"></div>
          <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide4" class="carousel-arrow" @click.prevent="prevSlide">❮</a> 
            <a href="#slide2" class="carousel-arrow" @click.prevent="nextSlide">❯</a>
          </div>
        </div>
        <div id="slide2" class="carousel-item relative w-full">
          <img src="/images/NS2.jpg" class="w-full h-full object-cover" alt="School Image 2" />
          <div class="absolute inset-0 bg-black opacity-20"></div>
          <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide1" class="carousel-arrow" @click.prevent="prevSlide">❮</a> 
            <a href="#slide3" class="carousel-arrow" @click.prevent="nextSlide">❯</a>
          </div>
        </div>
        <div id="slide3" class="carousel-item relative w-full">
          <img src="/images/NS3.jpg" class="w-full h-full object-cover" alt="School Image 3" />
          <div class="absolute inset-0 bg-black opacity-20"></div>
          <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide2" class="carousel-arrow" @click.prevent="prevSlide">❮</a> 
            <a href="#slide4" class="carousel-arrow" @click.prevent="nextSlide">❯</a>
          </div>
        </div>
        <div id="slide4" class="carousel-item relative w-full">
          <img src="/images/NS4.jpg" class="w-full h-full object-cover" alt="School Image 4" />
          <div class="absolute inset-0 bg-black opacity-20"></div>
          <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide3" class="carousel-arrow" @click.prevent="prevSlide">❮</a> 
            <a href="#slide1" class="carousel-arrow" @click.prevent="nextSlide">❯</a>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Content with enhanced readability -->
    <div class="container mx-auto px-4 py-20 md:py-32 relative z-20">
      <div class="max-w-3xl content-wrapper backdrop-blur-sm bg-primary/30 p-6 rounded-lg shadow-xl">
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-4 text-glow">Shaping Tomorrow's Leaders Today</h1>
        <p class="text-xl text-white mb-8 max-w-2xl text-shadow">
          Welcome to Nishkalanka Mata English School, where we nurture young minds through quality education, 
          holistic development, and values that last a lifetime.
        </p>
        <div class="flex flex-wrap gap-4">
          <NuxtLink to="/admissions" class="px-6 py-3 bg-accent hover:bg-accent/90 text-primary font-bold rounded-md transition shadow-lg">
            Apply Now
          </NuxtLink>
          <NuxtLink to="/about" class="px-6 py-3 bg-white hover:bg-secondary text-primary font-bold rounded-md transition shadow-lg">
            Learn More
          </NuxtLink>
        </div>
      </div>
      
      <!-- Animated highlight elements -->
      <div class="absolute -bottom-16 -right-16 w-64 h-64 bg-accent/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div class="absolute top-10 -right-20 w-40 h-40 bg-accent/10 rounded-full filter blur-2xl animate-pulse animation-delay-2000"></div>
    </div>

    <!-- Stats banner -->
    <div class="bg-white/90 backdrop-blur-sm py-6 relative z-20 shadow-md">
      <div class="container mx-auto px-4">
        <div class="flex flex-wrap justify-around gap-y-4 text-center">
          <div class="w-1/2 md:w-1/4">
            <div class="text-3xl font-bold text-primary">18+ Years</div>
            <div class="text-gray-600">Experience</div>
          </div>
          <div class="w-1/2 md:w-1/4">
            <div class="text-3xl font-bold text-primary">30+</div>
            <div class="text-gray-600">Expert Teachers</div>
          </div>
          <div class="w-1/2 md:w-1/4">
            <div class="text-3xl font-bold text-primary">500+</div>
            <div class="text-gray-600">Happy Students</div>
          </div>
          <div class="w-1/2 md:w-1/4">
            <div class="text-3xl font-bold text-primary">95%</div>
            <div class="text-gray-600">Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';

// Current slide tracking
const currentSlideIndex = ref(0);
const totalSlides = 4;
let autoplayInterval = null;

// Navigation functions
const nextSlide = () => {
  currentSlideIndex.value = (currentSlideIndex.value + 1) % totalSlides;
  navigateToSlide();
};

const prevSlide = () => {
  currentSlideIndex.value = (currentSlideIndex.value - 1 + totalSlides) % totalSlides;
  navigateToSlide();
};

const navigateToSlide = () => {
  const slideId = `#slide${currentSlideIndex.value + 1}`;
  document.querySelector(slideId).scrollIntoView({ behavior: 'smooth' });
  resetAutoplay();
};

// Autoplay functionality
const startAutoplay = () => {
  autoplayInterval = setInterval(() => {
    nextSlide();
  }, 5000); // Change slide every 5 seconds
};

const resetAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval);
  }
  startAutoplay();
};

// Lifecycle hooks
onMounted(() => {
  startAutoplay();
});

onBeforeUnmount(() => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval);
  }
});
</script>

<style scoped>
.hero-section {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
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

/* Enhanced text styles for better readability */
.text-glow {
  text-shadow: 0 0 10px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5), 0 0 30px rgba(0,0,0,0.3);
  letter-spacing: 0.01em;
}

.text-shadow {
  text-shadow: 1px 1px 3px rgba(0,0,0,0.8);
}

.content-wrapper {
  backdrop-filter: blur(3px);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Custom styling for DaisyUI carousel arrows */
.carousel-arrow {
  width: 50px;
  height: 50px;
  background-color: rgba(255, 255, 255, 0.7);
  color: var(--color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer !important;
  z-index: 30;
  transition: all 0.3s ease;
  border: none;
  box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  opacity: 0.9;
  font-size: 1.5rem;
  text-decoration: none;
}

.carousel-arrow:hover {
  background-color: var(--color-accent);
  color: var(--color-primary);
  opacity: 1;
  text-decoration: none;
}

/* Mobile responsiveness for arrows */
@media (max-width: 640px) {
  .carousel-arrow {
    width: 40px;
    height: 40px;
    font-size: 1.25rem;
  }
}
</style>
