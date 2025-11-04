<template>
  <div 
    class="topper-card bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-accent/30 transform hover:-translate-y-1"
    :class="{'border-l-4 border-l-accent': rank <= 3}"
  >
    <!-- Rank Badge - Top 3 get special styling -->
    <div class="relative">
      <div 
        class="absolute top-3 right-3 z-10"
        :class="getRankBadgeClasses()"
      >
        <div class="flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm shadow-md">
          #{{ rank }}
        </div>
      </div>
      
      <!-- Student Image Section -->
      <div class="bg-gradient-to-br from-primary/5 to-accent/5 p-6 text-center">
        <div class="flex justify-center mb-4">
          <!-- Avatar/Image Container -->
          <div 
            class="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white shadow-lg overflow-hidden border-4 border-white"
          >
            <!-- If image exists, show it; otherwise show initials -->
            <img 
              v-if="topper.image" 
              :src="topper.image" 
              :alt="topper.name"
              class="w-full h-full object-cover"
            />
            <!-- Placeholder: Show initials -->
            <span v-else class="text-2xl font-bold">
              {{ getInitials(topper.name) }}
            </span>
          </div>
        </div>
        
        <!-- Student Name -->
        <h3 class="text-lg font-bold text-gray-800 mb-1">
          {{ topper.name }}
        </h3>
        
        <!-- Division Badge -->
        <span class="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
          {{ topper.division }} Division
        </span>
      </div>
    </div>
    
    <!-- Academic Details Section -->
    <div class="p-5 space-y-3">
      <!-- Percentage - Primary Metric -->
      <div class="text-center pb-3 border-b border-gray-100">
        <div class="text-3xl font-bold text-primary mb-1">
          {{ formatPercentage(topper.percentage) }}
        </div>
        <div class="text-xs text-gray-500 uppercase tracking-wide">
          Percentage
        </div>
      </div>
      
      <!-- Grade and Marks Grid -->
      <div class="grid grid-cols-2 gap-4">
        <!-- Letter Grade -->
        <div class="text-center">
          <div 
            class="inline-block px-4 py-2 rounded-lg font-bold text-lg"
            :class="getGradeBadgeClasses(topper.letterGrade)"
          >
            {{ topper.letterGrade }}
          </div>
          <div class="text-xs text-gray-500 mt-1">
            Grade
          </div>
        </div>
        
        <!-- Total Marks -->
        <div class="text-center">
          <div class="text-lg font-semibold text-gray-700">
            {{ formatMarks(topper.marks) }}
          </div>
          <div class="text-xs text-gray-500 mt-1">
            Marks
          </div>
        </div>
      </div>
    </div>
    
    <!-- Achievement Footer - Visible on Top 3 -->
    <div 
      v-if="rank <= 3" 
      class="bg-gradient-to-r from-accent/20 to-accent/10 px-4 py-2 text-center"
    >
      <span class="text-xs font-semibold text-primary flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        Top Performer
      </span>
    </div>
  </div>
</template>

<script>
/**
 * Component: TopperCard
 * 
 * Purpose: Reusable card component to display individual topper information
 * 
 * Props:
 * - topper (Object): Student's academic details
 *   - name (string): Student's full name
 *   - marks (number): Total marks obtained
 *   - percentage (number): Percentage scored
 *   - letterGrade (string): Grade (AA, A, B+, etc.)
 *   - division (string): Division (1st, 2nd, etc.)
 *   - image (string): Student photo URL (optional)
 * - rank (number): Position in the topper list
 * 
 * Features:
 * - Responsive card design with hover effects
 * - Dynamic rank badges with special styling for top 3
 * - Avatar with initials fallback when no image
 * - Color-coded grade badges
 * - Highlighted border for top 3 performers
 * - Smooth animations and transitions
 */

export default {
  name: 'TopperCard',
  
  props: {
    /**
     * Student topper data object
     * @type {Object}
     * @required
     */
    topper: {
      type: Object,
      required: true,
      validator: (value) => {
        // Validate required fields
        return (
          value.name &&
          typeof value.marks === 'number' &&
          typeof value.percentage === 'number' &&
          value.letterGrade &&
          value.division
        )
      }
    },
    
    /**
     * Student's rank position
     * @type {Number}
     * @required
     */
    rank: {
      type: Number,
      required: true,
      validator: (value) => value > 0
    }
  },
  
  methods: {
    /**
     * Extract initials from full name for avatar placeholder
     * 
     * @param {string} name - Full name of the student
     * @returns {string} Initials (max 2 characters)
     * 
     * @example
     * getInitials('Binay Barman') // Returns 'BB'
     * getInitials('Md. Husain Ansari') // Returns 'MA'
     */
    getInitials(name) {
      if (!name) return '?'
      
      const words = name.trim().split(' ').filter(word => word.length > 0)
      
      if (words.length === 0) return '?'
      if (words.length === 1) return words[0].charAt(0).toUpperCase()
      
      // Get first letter of first and last word, skip middle names
      const firstInitial = words[0].charAt(0).toUpperCase()
      const lastInitial = words[words.length - 1].charAt(0).toUpperCase()
      
      return firstInitial + lastInitial
    },
    
    /**
     * Get dynamic CSS classes for rank badge based on position
     * Top 3 ranks get special gold/silver/bronze styling
     * 
     * @returns {string} Tailwind CSS classes
     */
    getRankBadgeClasses() {
      switch (this.rank) {
        case 1:
          // Gold for 1st rank
          return 'bg-gradient-to-br from-yellow-400 to-yellow-500 text-white'
        case 2:
          // Silver for 2nd rank
          return 'bg-gradient-to-br from-gray-300 to-gray-400 text-gray-800'
        case 3:
          // Bronze for 3rd rank
          return 'bg-gradient-to-br from-orange-400 to-orange-500 text-white'
        default:
          // Primary blue for other ranks
          return 'bg-primary text-white'
      }
    },
    
    /**
     * Get dynamic CSS classes for grade badge based on letter grade
     * Higher grades get more prominent colors
     * 
     * @param {string} grade - Letter grade (AA, A, B+, etc.)
     * @returns {string} Tailwind CSS classes
     */
    getGradeBadgeClasses(grade) {
      const gradeUpper = grade?.toUpperCase() || ''
      
      if (gradeUpper === 'AA' || gradeUpper === 'A+') {
        return 'bg-accent text-primary'
      } else if (gradeUpper === 'A') {
        return 'bg-primary/20 text-primary'
      } else if (gradeUpper.startsWith('B')) {
        return 'bg-blue-100 text-blue-700'
      } else if (gradeUpper.startsWith('C')) {
        return 'bg-green-100 text-green-700'
      } else {
        return 'bg-gray-100 text-gray-700'
      }
    },
    
    /**
     * Format percentage with consistent decimal places
     * 
     * @param {number} percentage - Raw percentage value
     * @returns {string} Formatted percentage with % symbol
     * 
     * @example
     * formatPercentage(70.57) // Returns '70.57%'
     * formatPercentage(89.85) // Returns '89.85%'
     */
    formatPercentage(percentage) {
      if (typeof percentage !== 'number') return 'N/A'
      
      // If percentage is a whole number, don't show decimals
      if (percentage % 1 === 0) {
        return `${percentage}%`
      }
      
      // Otherwise show up to 2 decimal places
      return `${percentage.toFixed(2)}%`
    },
    
    /**
     * Format marks for display
     * 
     * @param {number} marks - Raw marks value
     * @returns {string} Formatted marks
     * 
     * @example
     * formatMarks(494) // Returns '494'
     * formatMarks(89.85) // Returns '89.85'
     */
    formatMarks(marks) {
      if (typeof marks !== 'number') return 'N/A'
      
      // If marks is a whole number, don't show decimals
      if (marks % 1 === 0) {
        return marks.toString()
      }
      
      // Otherwise show up to 2 decimal places
      return marks.toFixed(2)
    }
  }
}
</script>

<style scoped>
/**
 * Additional custom styles for TopperCard component
 * Handles specific transitions and effects not covered by Tailwind
 */

.topper-card {
  /* Smooth transition for all properties */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Enhanced hover state */
.topper-card:hover {
  /* Slight lift effect on hover */
  transform: translateY(-4px);
}

/* Rank badge pulse animation for top 3 */
.topper-card .absolute > div {
  animation: subtle-pulse 2s ease-in-out infinite;
}

@keyframes subtle-pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* Stop animation on hover to avoid distraction */
.topper-card:hover .absolute > div {
  animation: none;
}
</style>
