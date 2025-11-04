<template>
  <div class="min-h-screen bg-gradient-to-b from-secondary to-white">
    <!-- Page Header Section -->
    <section class="bg-primary text-secondary py-12 px-6 sm:px-8">
      <div class="container mx-auto max-w-7xl">
        <div class="text-center">
          <!-- Breadcrumb Navigation -->
          <nav class="mb-4 text-sm">
            <NuxtLink to="/" class="hover:text-accent transition">Home</NuxtLink>
            <span class="mx-2">/</span>
            <span class="text-accent">School Toppers</span>
          </nav>
          
          <!-- Page Title -->
          <h1 class="text-4xl md:text-5xl font-bold mb-4">
            School Toppers – Achievements
          </h1>
          
          <!-- Subtitle -->
          <p class="text-lg opacity-90 max-w-2xl mx-auto">
            Celebrating academic excellence and the outstanding achievements of our brilliant students
          </p>
          
          <!-- Total Toppers Count -->
          <div v-if="hasToppers" class="mt-6 inline-block bg-accent text-primary px-6 py-2 rounded-full font-semibold">
            {{ totalToppers }} Outstanding Performer{{ totalToppers !== 1 ? 's' : '' }}
          </div>
        </div>
      </div>
    </section>
    
    <!-- Filters Section -->
    <section class="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200">
      <div class="container mx-auto max-w-7xl py-4 px-6 sm:px-8">
        <div class="flex flex-col lg:flex-row items-center justify-between gap-4">
          <!-- Year Filter - Tabs -->
          <div class="w-full lg:w-auto">
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Select Year:
            </label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="year in availableYears"
                :key="year"
                @click="setYear(year)"
                class="px-6 py-2 rounded-lg font-semibold transition-all duration-200 border-2"
                :class="selectedYear === year 
                  ? 'bg-primary text-white border-primary shadow-md' 
                  : 'bg-white text-gray-700 border-gray-300 hover:border-primary hover:text-primary hover:shadow'"
              >
                {{ year }}
              </button>
            </div>
          </div>
          
          <!-- Exam Type Filter - Toggle Buttons -->
          <div class="w-full lg:w-auto">
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Examination Type:
            </label>
            <div class="inline-flex rounded-lg border-2 border-gray-300 overflow-hidden">
              <button
                v-for="examType in availableExamTypes"
                :key="examType"
                @click="setExamType(examType)"
                class="px-6 py-2 font-semibold transition-all duration-200 border-r-2 border-gray-300 last:border-r-0"
                :class="selectedExam === examType 
                  ? 'bg-primary text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'"
              >
                {{ examType }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Main Content Section -->
    <section class="py-12 px-6 sm:px-8">
      <div class="container mx-auto max-w-7xl">
        <!-- Loading State -->
        <div v-if="isLoading" class="text-center py-20">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
          <p class="mt-4 text-gray-600">Loading toppers...</p>
        </div>
        
        <!-- Error State -->
        <div v-else-if="error" class="text-center py-20">
          <div class="text-red-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Oops! Something went wrong</h3>
          <p class="text-gray-600">{{ error }}</p>
        </div>
        
        <!-- Empty State -->
        <div v-else-if="!hasToppers" class="text-center py-20">
          <div class="text-gray-400 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">No Toppers Found</h3>
          <p class="text-gray-600">
            No topper data available for {{ examTypeLabel }} in {{ selectedYear }}
          </p>
        </div>
        
        <!-- Toppers Display -->
        <div v-else>
          <!-- When "All" is selected, show separate sections for each exam type -->
          <div v-if="selectedExam === 'All'">
            <div 
              v-for="examGroup in filteredToppers" 
              :key="`${examGroup.year}-${examGroup.exam}`"
              class="mb-12 last:mb-0"
            >
              <!-- Exam Type Section Header -->
              <div class="mb-6 pb-4 border-b-4 border-accent/30">
                <div class="flex items-center justify-between">
                  <h2 class="text-3xl font-bold text-primary flex items-center">
                    <span class="bg-accent/20 text-primary px-4 py-2 rounded-lg mr-3">
                      {{ examGroup.exam }}
                    </span>
                    Toppers {{ examGroup.year }}
                  </h2>
                  <span class="text-sm font-semibold text-gray-600 bg-gray-100 px-4 py-2 rounded-full">
                    {{ examGroup.toppers.length }} Student{{ examGroup.toppers.length !== 1 ? 's' : '' }}
                  </span>
                </div>
              </div>
              
              <!-- Toppers Grid -->
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <TopperCard 
                  v-for="topper in examGroup.toppers" 
                  :key="`${topper.name}-${topper.marks}`"
                  :topper="topper"
                  :rank="topper.rank"
                />
              </div>
            </div>
          </div>
          
          <!-- When specific exam is selected, show single grid -->
          <div v-else>
            <div 
              v-for="examGroup in filteredToppers" 
              :key="`${examGroup.year}-${examGroup.exam}`"
            >
              <!-- Single Exam Header -->
              <div class="mb-8 text-center">
                <h2 class="text-3xl font-bold text-primary mb-2">
                  {{ examGroup.exam }} Toppers {{ examGroup.year }}
                </h2>
                <p class="text-gray-600">
                  Showcasing {{ examGroup.toppers.length }} exceptional student{{ examGroup.toppers.length !== 1 ? 's' : '' }}
                </p>
              </div>
              
              <!-- Toppers Grid -->
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <TopperCard 
                  v-for="topper in examGroup.toppers" 
                  :key="`${topper.name}-${topper.marks}`"
                  :topper="topper"
                  :rank="topper.rank"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Call to Action Section -->
    <section class="bg-gradient-to-r from-primary to-primary/90 text-white py-12 px-6 sm:px-8 mt-12">
      <div class="container mx-auto max-w-4xl text-center">
        <h2 class="text-3xl font-bold mb-4">
          Join Our Legacy of Excellence
        </h2>
        <p class="text-lg opacity-90 mb-6">
          These outstanding achievements inspire us to continue providing quality education. 
          Be part of our success story.
        </p>
        <NuxtLink 
          to="/admissions/details" 
          class="inline-block bg-accent text-primary px-8 py-3 rounded-lg font-bold hover:bg-accent/90 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Explore Admissions
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script>
/**
 * Page: School Toppers - Achievements
 * Path: /achievements/toppers
 * 
 * Purpose: Display and celebrate academic achievements of school toppers
 * 
 * Features:
 * - Dynamic filtering by year and examination type
 * - Responsive grid layout (3/2/1 columns)
 * - SEO optimized with dynamic meta tags
 * - Separate sections for different exam types when "All" is selected
 * - Loading, error, and empty states
 * - Smooth transitions and animations
 * - Call-to-action section for admissions
 * 
 * Dependencies:
 * - useToppers composable (data management)
 * - TopperCard component (individual topper display)
 */

import { useToppers } from '@/composables/useToppers'
import TopperCard from '@/components/topper/TopperCard.vue'

export default {
  name: 'ToppersPage',
  
  components: {
    TopperCard
  },
  
  /**
   * Setup function - Vue 2 compatible
   * Initialize composable and SEO meta tags
   */
  setup() {
    const {
      selectedYear,
      selectedExam,
      isLoading,
      error,
      availableYears,
      availableExamTypes,
      filteredToppers,
      totalToppers,
      hasToppers,
      examTypeLabel,
      setYear,
      setExamType,
      resetFilters,
      fetchToppers
    } = useToppers()
    
    return {
      // State
      selectedYear,
      selectedExam,
      isLoading,
      error,
      
      // Computed
      availableYears,
      availableExamTypes,
      filteredToppers,
      totalToppers,
      hasToppers,
      examTypeLabel,
      
      // Methods
      setYear,
      setExamType,
      resetFilters,
      fetchToppers
    }
  },
  
  /**
   * Head function for SEO optimization
   * Dynamically updates meta tags based on selected filters
   */
  head() {
    const year = this.selectedYear
    const exam = this.examTypeLabel
    const count = this.totalToppers
    
    return {
      title: `School Toppers ${year} - ${exam} | Nishkalanka Mata English School`,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: `Celebrating ${count} outstanding toppers from ${exam} examinations in ${year}. View the academic achievements and success stories of our brilliant students at Nishkalanka Mata English School.`
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: `school toppers, academic achievements, ${exam}, ${year} results, top students, Nishkalanka Mata English School, examination results, merit list`
        },
        // Open Graph / Facebook
        {
          hid: 'og:title',
          property: 'og:title',
          content: `School Toppers ${year} - ${exam} Results`
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: `Celebrating ${count} outstanding performers in ${exam} ${year}. Excellence in education at Nishkalanka Mata English School.`
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website'
        },
        // Twitter Card
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image'
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: `School Toppers ${year} - ${exam}`
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: `View ${count} top performers from ${exam} examinations at Nishkalanka Mata English School`
        }
      ],
      link: [
        {
          rel: 'canonical',
          href: 'https://nishkalankaschool.com/achievements/toppers'
        }
      ]
    }
  },
  
  /**
   * Lifecycle hook: Component mounted
   * Can be used for analytics or future data fetching
   */
  mounted() {
    // Optional: Track page view for analytics
    console.log('Toppers page loaded')
    
    // Optional: Fetch toppers from API (when implemented)
    // this.fetchToppers()
  }
}
</script>

<style scoped>
/**
 * Component-specific styles
 * Most styling is handled by Tailwind utility classes
 */

/* Smooth scroll behavior for filter changes */
html {
  scroll-behavior: smooth;
}

/* Enhanced sticky filter bar on scroll */
.sticky {
  backdrop-filter: blur(10px);
}

/* Animation for cards appearing */
.grid > * {
  animation: fadeInUp 0.5s ease-out;
  animation-fill-mode: both;
}

.grid > *:nth-child(1) { animation-delay: 0.1s; }
.grid > *:nth-child(2) { animation-delay: 0.2s; }
.grid > *:nth-child(3) { animation-delay: 0.3s; }
.grid > *:nth-child(4) { animation-delay: 0.4s; }
.grid > *:nth-child(5) { animation-delay: 0.5s; }
.grid > *:nth-child(6) { animation-delay: 0.6s; }

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Ensure filter buttons are keyboard accessible */
button:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Print styles - optimize for printing topper lists */
@media print {
  .sticky,
  nav,
  button {
    display: none !important;
  }
  
  .grid {
    display: block !important;
  }
  
  .topper-card {
    page-break-inside: avoid;
    margin-bottom: 1rem;
  }
}
</style>
