<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Frequently Asked Questions</h1>
        <p class="text-xl text-white text-center mt-4">
          Answers to common questions about our school
        </p>
      </div>
    </div>

    <!-- FAQ Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Search Box -->
        <div class="bg-white rounded-lg shadow-md p-4 mb-12">
          <div class="relative">
            <input 
              type="text" 
              v-model="searchQuery" 
              class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-primary" 
              placeholder="Search for questions..." 
            />
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-400 absolute top-3 right-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        
        <!-- FAQ Categories -->
        <div class="flex flex-wrap gap-3 mb-12">
          <button 
            @click="currentCategory = 'all'" 
            class="px-4 py-2 rounded-full text-sm font-medium transition-all" 
            :class="currentCategory === 'all' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            All Questions
          </button>
          <button 
            v-for="category in categories" 
            :key="category" 
            @click="currentCategory = category" 
            class="px-4 py-2 rounded-full text-sm font-medium transition-all" 
            :class="currentCategory === category ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            {{ category }}
          </button>
        </div>
        
        <!-- FAQ Accordion -->
        <div class="space-y-6">
          <div 
            v-for="(faq, index) in filteredFaqs" 
            :key="index"
            class="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <div 
              @click="toggleFaq(index)" 
              class="p-6 flex justify-between items-center cursor-pointer"
              :class="openFaq === index ? 'border-b border-gray-200' : ''"
            >
              <h3 class="text-lg font-bold text-primary">{{ faq.question }}</h3>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                class="h-6 w-6 text-primary transition-transform duration-300" 
                :class="openFaq === index ? 'transform rotate-180' : ''"
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div 
              v-show="openFaq === index"
              class="p-6 bg-gray-50"
            >
              <p class="text-gray-700" v-html="faq.answer"></p>
            </div>
          </div>
        </div>
        
        <!-- No Results Message -->
        <div v-if="filteredFaqs.length === 0" class="text-center py-12">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 class="text-xl font-bold text-gray-700 mb-2">No Results Found</h3>
          <p class="text-gray-600">We couldn't find any questions matching your search. Please try different keywords or browse by category.</p>
        </div>
        
        <!-- Still Have Questions -->
        <div class="bg-primary/5 p-8 rounded-lg text-center mt-16">
          <h3 class="text-2xl font-bold text-primary mb-4">Still Have Questions?</h3>
          <p class="text-gray-700 mb-6">
            If you can't find the answer you're looking for, please don't hesitate to contact us.
            Our administrative staff is ready to assist you.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <NuxtLink to="/contact" class="inline-block bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-md shadow transition">
              Contact Us
            </NuxtLink>
            <a :href="`tel:${formatPhoneForDisplay()}`" class="inline-block bg-white hover:bg-gray-100 text-primary px-6 py-3 rounded-md shadow border border-primary transition">
              Call: {{ formatPhoneForDisplay() }}
            </a>
          </div>
        </div>
        
        <!-- Navigation links -->
        <div class="flex flex-wrap justify-between items-center pt-8 mt-12 border-t border-gray-200">
          <NuxtLink to="/about/infrastructure" class="flex items-center text-primary hover:text-accent transition">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Infrastructure
          </NuxtLink>
          
          <NuxtLink to="/about" class="flex items-center text-primary hover:text-accent transition">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Back to About
          </NuxtLink>
          
          <NuxtLink to="/contact" class="flex items-center text-primary hover:text-accent transition">
            Contact Us
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// Set page metadata
useHead({
  title: 'FAQ - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Find answers to frequently asked questions about Nishkalanka Mata English School, admission process, curriculum, and more.' }
  ]
});

const searchQuery = ref('');
const currentCategory = ref('all');
const openFaq = ref(null);

// Categories
const categories = [
  'Admissions', 
  'Academics', 
  'School Life', 
  'Facilities'
];

// FAQ Data
const faqsData = [
  {
    question: "What is the admission process for new students?",
    answer: "The admission process involves submitting an application form, entrance assessment, and an interview with both the student and parents. For detailed information, please visit our <a href='/admissions/details' class='text-primary hover:underline'>Admissions</a> page.",
    category: "Admissions"
  },
  {
    question: "What are the school hours?",
    answer: "Our school operates from Monday to Friday, 8:40 AM to 2:50 PM. On Saturdays, we run from 8:30 AM to 10:30 AM for selected activities and special classes.",
    category: "School Life"
  },
  {
    question: "What curriculum does the school follow?",
    answer: "We follow the National Education Board curriculum, with additional enhancements in key subjects. Our approach combines traditional academic rigor with modern teaching methodologies.",
    category: "Academics"
  },
  {
    question: "Is transportation available for students?",
    answer: "Yes, we provide transportation services with school buses covering major routes in the city. Each bus is equipped with GPS tracking and supervised by trained staff to ensure student safety.",
    category: "Facilities"
  },
  {
    question: "What extracurricular activities are offered?",
    answer: "We offer a wide range of extracurricular activities including sports (cricket, football, basketball), arts (music, dance, drama), STEM clubs, debating, and community service programs.",
    category: "School Life"
  },
  {
    question: "How does the school handle student assessment?",
    answer: "We follow a comprehensive assessment system that includes formative and summative evaluations, project work, class participation, and standardized tests. Progress reports are issued quarterly.",
    category: "Academics"
  },
  {
    question: "Are there scholarships available for students?",
    answer: "Yes, we offer both merit-based and need-based scholarships. Details can be found on our <a href='/admissions/scholarships' class='text-primary hover:underline'>Scholarships</a> page.",
    category: "Admissions"
  },
  {
    question: "What is the teacher-to-student ratio?",
    answer: "We maintain a teacher-to-student ratio of 1:25 to ensure personalized attention and effective classroom management.",
    category: "Academics"
  },
  {
    question: "Does the school provide lunch?",
    answer: "Yes, we have a cafeteria that provides nutritious, balanced meals. Students can either subscribe to our meal plan or bring their own lunch from home.",
    category: "Facilities"
  },
  {
    question: "How does the school handle discipline?",
    answer: "We believe in positive reinforcement and restorative discipline practices. Our approach focuses on helping students understand their actions and make better choices.",
    category: "School Life"
  },
  {
    question: "What technology resources are available?",
    answer: "Our classrooms are equipped with smart boards, and we have two computer labs with high-speed internet. Students from Class 6 onwards have access to digital learning platforms.",
    category: "Facilities"
  },
  {
    question: "What sports facilities are available?",
    answer: "We have a multi-purpose sports field, basketball and volleyball courts, badminton facilities, and a table tennis area. We also organize regular inter-house sports competitions.",
    category: "Facilities"
  },
  {
    question: "How can parents get involved?",
    answer: "We encourage parent involvement through our Parent-Teacher Association (PTA), volunteer opportunities, and regular parent-teacher meetings. We also host family events throughout the year.",
    category: "School Life"
  },
  {
    question: "What security measures are in place?",
    answer: "Our campus has 24/7 security personnel, CCTV surveillance, and a strict visitor check-in policy. We conduct regular safety drills and have emergency protocols in place.",
    category: "Facilities"
  },
  {
    question: "What are the fees and payment options?",
    answer: "Our fee structure varies by grade level. We offer multiple payment options including annual, semi-annual, and quarterly payments. For detailed information, please visit our <a href='/admissions/fees' class='text-primary hover:underline'>Fee Structure</a> page.",
    category: "Admissions"
  }
];

// Filter FAQs based on search query and category
const filteredFaqs = computed(() => {
  return faqsData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                        faq.answer.toLowerCase().includes(searchQuery.value.toLowerCase());
    
    const matchesCategory = currentCategory.value === 'all' || faq.category === currentCategory.value;
    
    return matchesSearch && matchesCategory;
  });
});

// Toggle FAQ accordion
const toggleFaq = (index) => {
  if (openFaq.value === index) {
    openFaq.value = null;
  } else {
    openFaq.value = index;
  }
};

const { formatPhoneForDisplay } = useContactInfo();
</script>
