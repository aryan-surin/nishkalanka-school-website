<template>
  <div class="topper-card bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-primary group">
    <!-- Rank Badge -->
    <div class="relative">
      <div class="absolute top-4 left-4 z-10">
        <div class="rank-badge bg-gradient-to-br from-accent to-yellow-500 text-primary font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span class="text-lg">Rank #{{ rank }}</span>
        </div>
      </div>

      <!-- Topper Image -->
      <div class="relative h-64 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
        <img 
          :src="topper.image || '/images/topper/placeholder.jpg'" 
          :alt="`${topper.name} - Topper`"
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          @error="handleImageError"
        />
        <!-- Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
    </div>

    <!-- Card Content -->
    <div class="p-6 space-y-4">
      <!-- Student Name -->
      <div class="text-center border-b border-gray-200 pb-3">
        <h3 class="text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-200">
          {{ topper.name }}
        </h3>
      </div>

      <!-- Achievement Details Grid -->
      <div class="grid grid-cols-2 gap-4">
        <!-- Percentage/Marks -->
        <div class="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-4 text-center">
          <p class="text-sm text-gray-600 font-medium mb-1">Percentage</p>
          <p class="text-3xl font-bold text-primary">
            {{ topper.percentage }}%
          </p>
        </div>

        <!-- Letter Grade -->
        <div class="bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg p-4 text-center">
          <p class="text-sm text-gray-600 font-medium mb-1">Grade</p>
          <p class="text-3xl font-bold text-accent">
            {{ topper.letterGrade }}
          </p>
        </div>
      </div>

      <!-- Additional Info -->
      <div class="flex items-center justify-between pt-2 border-t border-gray-100">
        <div class="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
          </svg>
          <span class="text-sm font-semibold text-gray-700">{{ topper.division }} Division</span>
        </div>
        
        <!-- Marks Display (if different from percentage) -->
        <div v-if="topper.marks !== topper.percentage" class="text-sm text-gray-600">
          <span class="font-semibold">{{ topper.marks }}</span> marks
        </div>
      </div>

      <!-- Achievement Badge -->
      <div class="flex justify-center pt-2">
        <div class="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          Outstanding Achievement
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Component: TopperCard
 * 
 * Purpose: Display individual topper information in a card layout
 * 
 * Features:
 * - Responsive card design with hover effects
 * - Rank badge display
 * - Student photo with fallback
 * - Achievement details (percentage, grade, marks)
 * - Division and additional info
 * - Gradient backgrounds and smooth transitions
 * 
 * Props:
 * - topper: Object containing student details
 * - rank: Number indicating student's rank
 */

export default {
  name: 'TopperCard',
  
  props: {
    /**
     * Topper data object
     * @type {Object}
     * @required
     */
    topper: {
      type: Object,
      required: true,
      validator: (value) => {
        return value.name && value.percentage && value.letterGrade
      }
    },
    
    /**
     * Rank/position of the topper
     * @type {Number}
     * @required
     */
    rank: {
      type: Number,
      required: true,
      validator: (value) => {
        return value > 0
      }
    }
  },
  
  methods: {
    /**
     * Handle image loading error - fallback to placeholder
     * @param {Event} event - Image error event
     */
    handleImageError(event) {
      event.target.src = '/images/topper/placeholder.jpg'
    }
  }
}
</script>

<style scoped>
/**
 * Component-specific styles for TopperCard
 * Enhances card appearance with custom styling
 */

.topper-card {
  /* Enable smooth transitions for all properties */
  transition-property: transform, box-shadow, border-color;
  transition-duration: 0.3s;
  transition-timing-function: ease-in-out;
}

/* Card hover effect - slight lift */
.topper-card:hover {
  transform: translateY(-8px);
}

/* Rank badge glow effect on hover */
.topper-card:hover .rank-badge {
  box-shadow: 0 0 20px rgba(255, 193, 7, 0.6);
}

/* Ensure images don't overflow */
img {
  display: block;
  max-width: 100%;
}

/* Custom gradient animation on hover */
@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.topper-card:hover .bg-gradient-to-r {
  animation: gradientShift 3s ease infinite;
  background-size: 200% 200%;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .rank-badge {
    font-size: 0.875rem;
    padding: 0.5rem 0.75rem;
  }
  
  .rank-badge .h-5 {
    height: 1rem;
    width: 1rem;
  }
}

/* Print optimization */
@media print {
  .topper-card {
    break-inside: avoid;
    box-shadow: none;
    border: 1px solid #ddd;
  }
  
  .topper-card:hover {
    transform: none;
  }
}
</style>
