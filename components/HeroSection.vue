<template>
  <div class="hero-section relative overflow-hidden">
    <!-- Background with gradient overlay -->
    <div class="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70 z-10"></div>
    
    <!-- Continuous background image slider -->
    <div class="absolute inset-0 z-0">
      <div class="continuous-carousel">
        <div class="carousel-track">
          <!-- First set of images -->
          <div class="carousel-slide">
            <img src="/images/NS1.jpg" class="w-full h-full object-cover" alt="School Image 1" />
          </div>
          <div class="carousel-slide">
            <img src="/images/NS2.jpg" class="w-full h-full object-cover" alt="School Image 2" />
          </div>
          <div class="carousel-slide">
            <img src="/images/NS3.jpg" class="w-full h-full object-cover" alt="School Image 3" />
          </div>
          <div class="carousel-slide">
            <img src="/images/NS4.jpg" class="w-full h-full object-cover" alt="School Image 4" />
          </div>
          
          <!-- Duplicate set of images for continuous loop -->
          <div class="carousel-slide">
            <img src="/images/NS1.jpg" class="w-full h-full object-cover" alt="School Image 1" />
          </div>
          <div class="carousel-slide">
            <img src="/images/NS2.jpg" class="w-full h-full object-cover" alt="School Image 2" />
          </div>
          <div class="carousel-slide">
            <img src="/images/NS3.jpg" class="w-full h-full object-cover" alt="School Image 3" />
          </div>
          <div class="carousel-slide">
            <img src="/images/NS4.jpg" class="w-full h-full object-cover" alt="School Image 4" />
          </div>
        </div>
      </div>
    </div>
    
    <!-- Content -->
    <div class="container mx-auto px-4 py-20 md:py-32 relative z-20">
      <div class="max-w-3xl">
        <h1 class="text-4xl md:text-6xl font-bold text-secondary mb-4 drop-shadow-lg">Shaping Tomorrow's Leaders Today</h1>
        <p class="text-xl text-secondary/90 mb-8 max-w-2xl drop-shadow-md">
          Welcome to Nishkalanka Mata English School, where we nurture young minds through quality education, 
          holistic development, and values that last a lifetime.
        </p>
        <div class="flex flex-wrap gap-4">
          <NuxtLink to="/admissions" class="px-6 py-3 bg-accent hover:bg-accent/90 text-primary font-bold rounded-md transition shadow-lg">
            Apply Now
          </NuxtLink>
          <NuxtLink to="/about" class="px-6 py-3 bg-secondary hover:bg-secondary/90 text-primary font-bold rounded-md transition shadow-lg">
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
// No JavaScript needed for auto-sliding - it's handled by CSS animation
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

/* Continuous carousel styles */
.continuous-carousel {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
}

.carousel-track {
  display: flex;
  width: calc(100% * 8); /* 8 slides total (4 original + 4 duplicates) */
  height: 100%;
  animation: slideAnimation 24s ease infinite; /* 24s = 4 slides × (3s pause + 3s transition) */
}

.carousel-slide {
  min-width: calc(100% / 8);
  height: 100%;
}

@keyframes slideAnimation {
  /* First slide with 3s pause */
  0%, 12.5% {
    transform: translateX(0);
  }
  
  /* Transition to second slide */
  16.66%, 29.16% {
    transform: translateX(-12.5%);
  }
  
  /* Transition to third slide */
  33.33%, 45.83% {
    transform: translateX(-25%);
  }
  
  /* Transition to fourth slide */
  50%, 62.5% {
    transform: translateX(-37.5%);
  }
  
  /* Transition to fifth slide (duplicate of first) */
  66.66%, 79.16% {
    transform: translateX(-50%);
  }
  
  /* Transition to sixth slide (duplicate of second) */
  83.33%, 95.83% {
    transform: translateX(-62.5%);
  }
  
  /* Complete the loop to make it continuous */
  100% {
    transform: translateX(-75%);
  }
}

/* Pause animation on hover */
.continuous-carousel:hover .carousel-track {
  animation-play-state: paused;
}
</style>
