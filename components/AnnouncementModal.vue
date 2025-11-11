<template>
  <Transition name="modal-fade">
    <div v-if="isModalOpen && activeAnnouncements.length > 0" class="modal-overlay" @click.self="closeModal">
      <!-- External close button -->
      <button @click="closeModal" class="external-close-button" aria-label="Close">
        <span>&times;</span>
      </button>
      
      <div class="modal-container">
        <div class="modal-image">
          <img 
            :src="activeAnnouncements[currentIndex]?.image || '/images/NS4.jpg'" 
            :alt="activeAnnouncements[currentIndex]?.title || 'School Campus'"
            :key="currentIndex"
          />
          <div class="modal-header">
            <h2>Important Announcements</h2>
            <!-- Announcement Counter -->
            <div v-if="activeAnnouncements.length > 1" class="announcement-counter">
              {{ currentIndex + 1 }} of {{ activeAnnouncements.length }}
            </div>
          </div>
        </div>

        <!-- Carousel Container -->
        <div class="carousel-wrapper">
          <!-- Previous Button -->
          <button 
            v-if="activeAnnouncements.length > 1"
            @click="previousAnnouncement" 
            class="carousel-nav carousel-nav-prev"
            :class="{ 'disabled': currentIndex === 0 }"
            aria-label="Previous announcement"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <!-- Announcement Cards -->
          <div class="modal-content" @click="navigateToAnnouncement">
            <TransitionGroup name="slide" tag="div">
              <div 
                v-for="(announcement, index) in activeAnnouncements" 
                v-show="index === currentIndex"
                :key="announcement.id"
                class="announcement-card"
              >
                <div class="animated-element cursor-pointer">
                  <h3>{{ announcement.title }}</h3>
                  <div class="highlight-text content-preview">
                    {{ truncateContent(announcement.content) }}
                  </div>
                </div>
                
                <div class="announcement-details animated-element delay-1">
                  <p><strong>Valid From:</strong> {{ announcement.publishDateFormatted }}</p>
                  <p><strong>Valid Until:</strong> {{ announcement.endDateFormatted }}</p>
                  <p><strong>Contact:</strong> For more information, please call at {{ getPhonesFormatted() }} or email at {{ getEmailsFormatted() }}</p>
                </div>
                
                <div class="modal-cta animated-element delay-2">
                  <nuxt-link 
                    :to="`/announcements/${announcement.id}`" 
                    class="btn-admission"
                    @click.stop
                  >
                    <span class="btn-text">Read Full Announcement</span>
                    <span class="btn-icon">→</span>
                  </nuxt-link>
                  <button @click.stop="closeModal" class="btn-secondary">Close</button>
                </div>
              </div>
            </TransitionGroup>
          </div>

          <!-- Next Button -->
          <button 
            v-if="activeAnnouncements.length > 1"
            @click="nextAnnouncement" 
            class="carousel-nav carousel-nav-next"
            :class="{ 'disabled': currentIndex === activeAnnouncements.length - 1 }"
            aria-label="Next announcement"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <!-- Carousel Indicators -->
        <div v-if="activeAnnouncements.length > 1" class="carousel-indicators">
          <button
            v-for="(announcement, index) in activeAnnouncements"
            :key="`indicator-${announcement.id}`"
            @click="goToSlide(index)"
            class="indicator-dot"
            :class="{ 'active': index === currentIndex }"
            :aria-label="`Go to announcement ${index + 1}`"
          ></button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useContactInfo } from '~/composables/useContactInfo'
import { useAnnouncementsStore } from '~/composables/useAnnouncementsStore'

const router = useRouter()
const isModalOpen = ref(false)
const currentIndex = ref(0)
const { contactInfo, getPhonesFormatted, getEmailsFormatted } = useContactInfo()
const { getAllAnnouncements } = useAnnouncementsStore()

// Get all active highlighted announcements
const activeAnnouncements = computed(() => {
  const announcements = getAllAnnouncements()
  const now = new Date()
  
  // Find all highlighted announcements that are currently active (between publishDate and endDate)
  return announcements.filter(announcement => {
    const publishDate = new Date(announcement.publishDate)
    const endDate = new Date(announcement.endDate)
    return announcement.isHighlight && now >= publishDate && now <= endDate
  })
})

// Truncate content for preview
const truncateContent = (content) => {
  const maxLength = 200
  if (content.length <= maxLength) return content
  return content.substring(0, maxLength) + '...'
}

// Navigate to announcement detail page
const navigateToAnnouncement = () => {
  const currentAnnouncement = activeAnnouncements.value[currentIndex.value]
  if (currentAnnouncement) {
    closeModal()
    router.push(`/announcements/${currentAnnouncement.id}`)
  }
}

// Carousel navigation
const nextAnnouncement = () => {
  if (currentIndex.value < activeAnnouncements.value.length - 1) {
    currentIndex.value++
  }
}

const previousAnnouncement = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const goToSlide = (index) => {
  currentIndex.value = index
}

function closeModal() {
  isModalOpen.value = false
  currentIndex.value = 0 // Reset to first announcement
}

onMounted(() => {
  // Show modal automatically when component is mounted if there are active announcements
  if (activeAnnouncements.value.length > 0) {
    setTimeout(() => {
      isModalOpen.value = true
    }, 500) // Short delay for better user experience
  }
})
</script>

<style scoped>
/* Modal animations */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: all 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-from .modal-container,
.modal-fade-leave-to .modal-container {
  transform: scale(0.9);
}

/* Carousel slide transitions */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.4s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

/* Animation for content elements */
.animated-element {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s forwards;
}

.delay-1 {
  animation-delay: 0.2s;
}

.delay-2 {
  animation-delay: 0.4s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Modal styling */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  backdrop-filter: blur(3px);
  padding: 16px; /* Add padding to ensure modal doesn't touch screen edges */
}

.modal-container {
  background-color: #f9fafb;
  border-radius: 12px;
  width: 90%;
  max-width: 700px;
  max-height: 90vh; /* Prevent modal from being taller than viewport */
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease;
  overflow-y: auto; /* Allow scrolling within the modal */
}

.modal-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.modal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.7);
  transition: all 0.5s ease;
}

.modal-container:hover .modal-image img {
  transform: scale(1.1);
}

.modal-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: linear-gradient(to bottom, rgba(30, 58, 138, 0.85) 0%, rgba(30, 58, 138, 0) 100%);
}

.modal-header h2 {
  margin: 0;
  color: white;
  font-size: 1.8rem;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
  flex: 1;
}

/* Announcement counter in header */
.announcement-counter {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  color: white;
  font-weight: 600;
}

/* Carousel wrapper */
.carousel-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

/* Carousel navigation buttons */
.carousel-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(30, 58, 138, 0.8);
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.carousel-nav:hover:not(.disabled) {
  background: rgba(30, 58, 138, 1);
  transform: translateY(-50%) scale(1.1);
}

.carousel-nav.disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.carousel-nav-prev {
  left: -20px;
}

.carousel-nav-next {
  right: -20px;
}

/* Carousel indicators */
.carousel-indicators {
  display: flex;
  justify-content: center;
  gap: 8px;
  padding: 15px 0;
  margin-top: -10px;
}

.indicator-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #d1d5db;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.indicator-dot:hover {
  background: #9ca3af;
  transform: scale(1.2);
}

.indicator-dot.active {
  background: #1e3a8a;
  width: 30px;
  border-radius: 5px;
}

/* Announcement card */
.announcement-card {
  width: 100%;
}

/* Cursor pointer for clickable cards */
.cursor-pointer {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.cursor-pointer:hover {
  transform: scale(1.01);
}

/* Content preview with max height */
.content-preview {
  max-height: 150px;
  overflow: hidden;
  position: relative;
}

.modal-content {
  padding: 25px;
  flex: 1;
  overflow-y: auto;
}

.highlight-text {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #1f2937;
}

.announcement-details {
  margin: 20px 0;
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  border-left: 4px solid #1e3a8a;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.announcement-details p {
  color: #1f2937;
  margin-bottom: 8px;
}

.announcement-details strong {
  color: #1e3a8a;
}

.modal-cta {
  display: flex;
  justify-content: space-between;
  margin-top: 25px;
  gap: 15px;
}

.btn-admission {
  background: #10b981;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex: 1.5;
  text-decoration: none;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
}

.btn-admission:hover {
  background: #059669;
  transform: translateY(-3px);
  box-shadow: 0 7px 20px rgba(16, 185, 129, 0.4);
}

.btn-admission:active {
  transform: translateY(1px);
}

.btn-icon {
  transition: transform 0.3s ease;
}

.btn-admission:hover .btn-icon {
  transform: translateX(5px);
}

.btn-secondary {
  background: transparent;
  color: #1f2937;
  border: 1px solid #d1d5db;
  padding: 12px 20px;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 500;
  flex: 1;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background-color: #f3f4f6;
  color: #111827;
}

h3 {
  color: #1e3a8a;
  margin-top: 0;
  font-size: 1.8rem;
  margin-bottom: 15px;
  font-weight: 700;
}

/* External close button styling */
.external-close-button {
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(30, 58, 138, 0.8);
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 110;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  transition: all 0.2s ease;
}

.external-close-button:hover {
  background: rgba(30, 58, 138, 1);
  transform: rotate(90deg);
}

.external-close-button span {
  line-height: 1;
  display: block;
  margin-top: -2px;
}

/* Responsive styles for mobile */
@media (max-width: 640px) {
  .modal-container {
    width: 95%;
    max-height: 85vh;
    margin: 0 auto;
  }
  
  .modal-image {
    height: 150px;
  }
  
  .modal-header h2 {
    font-size: 1.5rem;
  }
  
  .modal-content {
    padding: 16px;
  }
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 10px;
  }
  
  .highlight-text {
    font-size: 1rem;
  }
  
  .announcement-details {
    padding: 15px;
    margin: 15px 0;
  }
  
  .modal-cta {
    flex-direction: column;
    gap: 10px;
  }
  
  .btn-admission, .btn-secondary {
    width: 100%;
    padding: 12px 16px;
  }
  
  .external-close-button {
    top: 15px;
    right: 15px;
    width: 36px;
    height: 36px;
    font-size: 22px;
  }
  
  .close-button {
    display: none;
  }

  /* Carousel navigation on mobile */
  .carousel-nav {
    width: 35px;
    height: 35px;
  }

  .carousel-nav-prev {
    left: -15px;
  }

  .carousel-nav-next {
    right: -15px;
  }

  .announcement-counter {
    font-size: 0.8rem;
    padding: 4px 10px;
  }
}

/* Very small screens */
@media (max-width: 380px) {
  .modal-image {
    height: 120px;
  }
  
  .modal-header h2 {
    font-size: 1.3rem;
  }
  
  h3 {
    font-size: 1.3rem;
  }
  
  .external-close-button {
    top: 10px;
    right: 10px;
    width: 32px;
    height: 32px;
    font-size: 20px;
  }

  /* Even smaller carousel nav */
  .carousel-nav {
    width: 30px;
    height: 30px;
  }

  .carousel-nav-prev {
    left: -10px;
  }

  .carousel-nav-next {
    right: -10px;
  }
}
</style>
