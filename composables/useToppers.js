import { ref, computed } from 'vue'
import topperData from '@/public/data/topperList.json'

let _selectedYear = null
let _selectedExam = null
let _isLoading = null
let _error = null

export const useToppers = () => {
  if (!_selectedYear) {
    _selectedYear = ref(2024)
    _selectedExam = ref('All')
    _isLoading = ref(false)
    _error = ref(null)
  }

  const selectedYear = _selectedYear
  const selectedExam = _selectedExam
  const isLoading = _isLoading
  const error = _error

  const availableYears = computed(() => {
    const years = [...new Set(topperData.map(item => item.year))]
    return years.sort((a, b) => b - a)
  })
  
  const availableExamTypes = computed(() => {
    const types = [...new Set(topperData.map(item => item.exam))]
    return ['All', ...types]
  })
  
  const filteredToppers = computed(() => {
    console.log('Filtering toppers for year:', selectedYear.value, 'exam:', selectedExam.value)
    
    let filtered = topperData.filter(item => item.year === selectedYear.value)
    
    if (selectedExam.value !== 'All') {
      filtered = filtered.filter(item => item.exam === selectedExam.value)
    }
    
    const result = filtered.map(examGroup => {
      const sortedToppers = [...examGroup.toppers].sort((a, b) => b.percentage - a.percentage)
      
      const toppersWithRank = sortedToppers.map((topper, index) => ({
        ...topper,
        rank: index + 1
      }))
      
      return {
        ...examGroup,
        toppers: toppersWithRank
      }
    })
    
    console.log('Filtered result:', result.length, 'exam groups found')
    return result
  })
  
  const totalToppers = computed(() => {
    return filteredToppers.value.reduce((total, group) => {
      return total + group.toppers.length
    }, 0)
  })
  
  const hasToppers = computed(() => {
    return totalToppers.value > 0
  })
  
  const examTypeLabel = computed(() => {
    return selectedExam.value === 'All' ? 'All Examinations' : selectedExam.value
  })

  const setYear = (year) => {
    console.log('Setting year to:', year)
    selectedYear.value = year
  }
  
  const setExamType = (exam) => {
    console.log('Setting exam type to:', exam)
    selectedExam.value = exam
  }
  
  const resetFilters = () => {
    selectedYear.value = 2024
    selectedExam.value = 'All'
  }
  
  const fetchToppers = async () => {
    console.log('Using static data. API integration pending.')
  }
  
  const getToppersByYearAndExam = (year, exam) => {
    const data = topperData.find(item => item.year === year && item.exam === exam)
    return data ? data.toppers : []
  }

  return {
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
    fetchToppers,
    getToppersByYearAndExam
  }
}
