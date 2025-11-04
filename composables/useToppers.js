/**
 * Composable: useToppers
 * 
 * Purpose: Manages topper data filtering and state management
 * Features:
 * - Loads topper data from static JSON file
 * - Filters by year and exam type
 * - Supports "All" exam type to show both Madhyamik and H.S.
 * - Provides available years and exam types
 * - Future-ready for API integration
 * 
 * @returns {Object} Topper data management functions and state
 */

import { ref, computed } from 'vue'
import topperData from '@/public/data/topperList.json'

export const useToppers = () => {
  // ========================================
  // STATE MANAGEMENT
  // ========================================
  
  /**
   * Current selected year filter
   * @type {Ref<number>}
   */
  const selectedYear = ref(2024) // Default to latest year
  
  /**
   * Current selected exam type filter
   * @type {Ref<string>}
   * @values 'All' | 'Madhyamik' | 'H.S.'
   */
  const selectedExam = ref('All') // Default to show all exams
  
  /**
   * Loading state for future API calls
   * @type {Ref<boolean>}
   */
  const isLoading = ref(false)
  
  /**
   * Error state for data fetching
   * @type {Ref<string|null>}
   */
  const error = ref(null)

  // ========================================
  // COMPUTED PROPERTIES
  // ========================================
  
  /**
   * Extract unique years from topper data, sorted in descending order
   * @returns {Array<number>} Array of available years
   */
  const availableYears = computed(() => {
    const years = [...new Set(topperData.map(item => item.year))]
    return years.sort((a, b) => b - a) // Sort descending (2024, 2023, ...)
  })
  
  /**
   * Extract unique exam types from topper data
   * @returns {Array<string>} Array of exam types
   */
  const availableExamTypes = computed(() => {
    const types = [...new Set(topperData.map(item => item.exam))]
    return ['All', ...types] // Add 'All' option at the beginning
  })
  
  /**
   * Filter toppers based on selected year and exam type
   * Returns data grouped by exam type when 'All' is selected
   * 
   * @returns {Array<Object>} Filtered topper data with ranking
   */
  const filteredToppers = computed(() => {
    // Filter by year first
    let filtered = topperData.filter(item => item.year === selectedYear.value)
    
    // If specific exam is selected, filter by exam type
    if (selectedExam.value !== 'All') {
      filtered = filtered.filter(item => item.exam === selectedExam.value)
    }
    
    // Sort and add rankings to each exam group
    return filtered.map(examGroup => {
      // Sort toppers by percentage in descending order
      const sortedToppers = [...examGroup.toppers].sort((a, b) => b.percentage - a.percentage)
      
      // Add rank to each topper
      const toppersWithRank = sortedToppers.map((topper, index) => ({
        ...topper,
        rank: index + 1
      }))
      
      return {
        ...examGroup,
        toppers: toppersWithRank
      }
    })
  })
  
  /**
   * Get total count of toppers for current selection
   * @returns {number} Total number of toppers
   */
  const totalToppers = computed(() => {
    return filteredToppers.value.reduce((total, group) => {
      return total + group.toppers.length
    }, 0)
  })
  
  /**
   * Check if there are any toppers for current selection
   * @returns {boolean} True if toppers exist
   */
  const hasToppers = computed(() => {
    return totalToppers.value > 0
  })
  
  /**
   * Get formatted exam type label for display
   * @returns {string} Formatted exam type name
   */
  const examTypeLabel = computed(() => {
    return selectedExam.value === 'All' 
      ? 'All Examinations' 
      : selectedExam.value
  })

  // ========================================
  // METHODS
  // ========================================
  
  /**
   * Update the selected year filter
   * @param {number} year - Year to filter by
   */
  const setYear = (year) => {
    selectedYear.value = year
  }
  
  /**
   * Update the selected exam type filter
   * @param {string} exam - Exam type to filter by
   */
  const setExamType = (exam) => {
    selectedExam.value = exam
  }
  
  /**
   * Reset filters to default values
   */
  const resetFilters = () => {
    selectedYear.value = 2024
    selectedExam.value = 'All'
  }
  
  /**
   * Future: Fetch toppers from API endpoint
   * TODO: Replace static import with API call
   * 
   * @example
   * const fetchToppers = async () => {
   *   isLoading.value = true
   *   error.value = null
   *   try {
   *     const response = await fetch('/api/toppers')
   *     const data = await response.json()
   *     topperData.value = data
   *   } catch (err) {
   *     error.value = err.message
   *   } finally {
   *     isLoading.value = false
   *   }
   * }
   */
  const fetchToppers = async () => {
    // TODO: Implement API call when backend is ready
    // Currently using static import from topperList.json
    console.log('Using static data. API integration pending.')
  }
  
  /**
   * Get toppers by specific year and exam type
   * Utility method for direct queries
   * 
   * @param {number} year - Year to query
   * @param {string} exam - Exam type to query
   * @returns {Array<Object>} Array of toppers
   */
  const getToppersByYearAndExam = (year, exam) => {
    const data = topperData.find(item => item.year === year && item.exam === exam)
    return data ? data.toppers : []
  }

  // ========================================
  // RETURN PUBLIC API
  // ========================================
  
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
    fetchToppers,
    getToppersByYearAndExam
  }
}
