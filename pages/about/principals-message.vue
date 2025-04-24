<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Principal's Message</h1>
        <p class="text-xl text-white text-center mt-4">
          A word from our educational leader
        </p>
      </div>
    </div>

    <!-- Principal's Message Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <div class="flex flex-col md:flex-row gap-8 items-start mb-12">
          <div class="md:w-1/3">
            <img src="/images/principal.jpg" alt="School Principal" class="rounded-lg shadow-lg w-full h-auto object-cover mb-4" 
                 onerror="this.src='/images/NS1.jpg'; this.onerror=null;" />
            <div class="bg-primary/5 p-4 rounded-lg">
              <h3 class="font-bold text-primary mb-2">{{ contactInfo.principal.name }}</h3>
              <p class="text-gray-700 text-sm">{{ contactInfo.principal.title }}, Nishkalanka Mata English School</p>
              <!-- <p class="text-gray-700 text-sm mt-2">PhD in Education Leadership</p> -->
              <!-- <p class="text-gray-700 text-sm">25+ years of educational experience</p> -->
            </div>
          </div>
          
          <div class="md:w-2/3">
            <h2 class="text-3xl font-bold text-primary mb-6">Dear Parents, Teachers & Students,</h2>
            
            <p class="text-gray-700 mb-4">
              It is with great pleasure that I welcome you to Nishkalanka Mata English School. As Principal, I am honored to lead 
              an institution that has been dedicated to excellence in education since 1968.
            </p>
            
            <p class="text-gray-700 mb-4">
              Welcome to the new academic year! Our goal is to provide a holistic education that nurtures academic excellence, 
              creativity, and personal growth.
            </p>
            
            <p class="text-gray-700 mb-4">
              We prioritize building strong values, character, and social skills, and we're committed to supporting students with diverse 
              needs. Our approach to technology integration focuses on digital responsibility and citizenship.
            </p>
            
            <p class="text-gray-700 mb-4">
              We're excited to offer various extracurricular activities, sports, and community service opportunities. We encourage 
              parents and students to participate in these programs to develop new skills and give back to the community.
            </p>
            
            <p class="text-gray-700 mb-4">
              Regular communication is key. We'll host parent-teacher conferences and provide regular updates on student progress. 
              Your feedback and suggestions are invaluable in helping us improve.
            </p>
            
            <p class="text-gray-700 mb-4">
              We're committed to:
            </p>
            
            <ul class="list-disc pl-8 text-gray-700 mb-4">
              <li>Providing a safe and inclusive environment</li>
              <li>Fostering a growth mind-set and love for learning</li>
              <li>Encouraging creativity, innovation, and critical thinking</li>
              <li>Supporting students' physical and mental well-being</li>
              <li>Building strong relationships between students, teachers, and parents</li>
            </ul>
            
            <p class="text-gray-700 mb-8">
              Let's work together to make this year outstanding for our students.
            </p>
            
            <div>
              <p class="text-gray-800 font-semibold">Sincerely,</p>
              <p class="text-primary font-bold mt-2">{{ contactInfo.principal.name }}</p>
              <p class="text-gray-700">{{ contactInfo.principal.title }}</p>
            </div>
          </div>
        </div>
        
        <!-- Navigation links -->
        <div class="flex flex-wrap justify-between items-center pt-8 border-t border-gray-200">
          <NuxtLink to="/about" class="flex items-center text-primary hover:text-accent transition">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to About
          </NuxtLink>
          
          <NuxtLink to="/about/mission-vision" class="flex items-center text-primary hover:text-accent transition">
            Mission & Vision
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
import { useContactInfo } from '~/composables/useContactInfo';

// Get contact info including principal's name
const { contactInfo } = useContactInfo();

// Set page metadata
useHead({
  title: "Principal's Message - Nishkalanka Mata English School",
  meta: [
    { name: 'description', content: `A welcome message from ${contactInfo.principal.name}, ${contactInfo.principal.title} of Nishkalanka Mata English School, sharing our educational philosophy and vision.` }
  ]
})
</script>
