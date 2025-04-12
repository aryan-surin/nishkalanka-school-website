<template>
  <div>
    <!-- Announcement Modal -->
    <AnnouncementModal />
    
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- About Section -->
    <AboutSection />
    
    <!-- News & Announcements -->
    <NewsSection />
    
    <!-- Academic Programs -->
    <!-- <AcademicsSection /> -->
    
    <!-- School Facilities -->
    <FacilitiesSection />
    
    <!-- Testimonials Section -->
    <!-- <TestimonialsSection /> -->
    
    <!-- Faculty Spotlight -->
    <!-- <FacultySection /> -->
    
    <!-- Gallery/Campus Life -->
    <!-- <GallerySection /> -->
    
    <!-- Call to Action -->
    <!-- <CtaSection /> -->
  </div>
</template>

<script setup>
// Import all section components
import AboutSection from '~/components/AboutSection.vue';
import NewsSection from '~/components/NewsSection.vue';
// import AcademicsSection from '~/components/AcademicsSection.vue';
import FacilitiesSection from '~/components/FacilitiesSection.vue';
// import TestimonialsSection from '~/components/TestimonialsSection.vue';
// import FacultySection from '~/components/FacultySection.vue';
// import GallerySection from '~/components/GallerySection.vue';
// import CtaSection from '~/components/CtaSection.vue';
import AnnouncementModal from '~/components/AnnouncementModal.vue';

// Set page metadata
useHead({
  title: 'Nishkalanka Mata English School - Home',
  meta: [
    { name: 'description', content: 'Welcome to Nishkalanka Mata English School, providing quality education since 2005. Join our community of learners and discover excellence in education.' }
  ]
})
</script>