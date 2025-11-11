<template>
  <Transition name="modal-fade">
    <div v-if="isModalOpen && activeAnnouncement" class="modal-overlay" @click.self="closeModal">
      <!-- External close button -->
      <button @click="closeModal" class="external-close-button" aria-label="Close">
        <span>&times;</span>
      </button>
      
      <div class="modal-container">
        <div class="modal-image">
          <img src="/images/NS4.jpg" alt="School Campus" />
          <div class="modal-header">
            <h2>Important Announcement</h2>
          </div>
        </div>
        <div class="modal-content">
          <div class="animated-element">
            <h3>{{ activeAnnouncement.title }}</h3>
            <div class="highlight-text" style="white-space: pre-line;">{{ activeAnnouncement.content }}</div>
          </div>
          
          <div class="announcement-details animated-element delay-1">
            <p><strong>Valid From:</strong> {{ activeAnnouncement.publishDateFormatted }}</p>
            <p><strong>Valid Until:</strong> {{ activeAnnouncement.endDateFormatted }}</p>
            <p><strong>Contact:</strong> For more information, please call at {{ getPhonesFormatted() }} or email at {{ getEmailsFormatted() }}</p>
          </div>
          
          <div class="modal-cta animated-element delay-2">
            <nuxt-link to="/admissions/details" class="btn-admission">
              <span class="btn-text">View Admissions</span>
              <span class="btn-icon">→</span>
            </nuxt-link>
            <button @click="closeModal" class="btn-secondary">Close</button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useContactInfo } from '~/composables/useContactInfo'
import { useAnnouncementsStore } from '~/composables/useAnnouncementsStore'

const isModalOpen = ref(false)
const { contactInfo, getPhonesFormatted, getEmailsFormatted } = useContactInfo()
const { getAllAnnouncements } = useAnnouncementsStore()

// Get the most recent highlighted announcement that is currently active
const activeAnnouncement = computed(() => {
  const announcements = getAllAnnouncements()
  const now = new Date()
  
  // Find the first highlighted announcement that is currently active (between publishDate and endDate)
  return announcements.find(announcement => {
    const publishDate = new Date(announcement.publishDate)
    const endDate = new Date(announcement.endDate)
    return announcement.isHighlight && now >= publishDate && now <= endDate
  })
})

function closeModal() {
  isModalOpen.value = false
}

onMounted(() => {
  // Show modal automatically when component is mounted if there's an active announcement
  if (activeAnnouncement.value) {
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
  transition: transform 10s ease;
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
}

.modal-content {
  padding: 25px;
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
}
</style>
