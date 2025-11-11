<!--
  REUSABLE ANNOUNCEMENT DETAIL PAGE
  
  This page dynamically displays ANY announcement from the announcements store.
  It automatically adapts its layout based on the announcement content:
  
  1. STRUCTURED MODE (for admission/document-heavy announcements):
     - Detects patterns like "Documents Required", "IMPORTANT NOTICE", fees, etc.
     - Displays beautiful cards with icons, checklists, and organized sections
     - Shows "Apply Now" button for admission-related content
  
  2. SIMPLE MODE (for general announcements):
     - Falls back to clean, formatted text display
     - Still includes hero section, status badges, and action buttons
     - No "Apply Now" button for non-admission announcements
  
  HOW TO ADD NEW ANNOUNCEMENTS:
  1. Add new announcement object to composables/useAnnouncementsStore.js
  2. Include required fields: id, title, content, publishDate, endDate, isHighlight
  3. This page will automatically:
     - Parse and detect content structure
     - Display appropriate UI components
     - Show relevant action buttons
     - Apply animations and styling
  
  SUPPORTED CONTENT PATTERNS:
  - "Classes [name]" → Displays in purple card
  - "[time] am/pm to [time] am/pm" → Shows office hours card
  - "₹[amount]" → Displays fee card
  - "Documents Required at the Time of Admission:" → Creates checklist
  - "Documents Required after Six Months..." → Creates secondary checklist
  - "IMPORTANT NOTICE:" → Highlights in red/pink alert box
  - "admission" keyword → Shows "Apply Now" button
  
  Examples: /announcements/1, /announcements/2, /announcements/3
-->
<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
    <!-- Hero Section with Background Image -->
    <div class="relative overflow-hidden py-20 mb-12" v-if="announcement">
      <!-- Background Image with Overlay -->
      <div class="absolute inset-0">
        <img 
          :src="announcement.image || '/images/NS4.jpg'" 
          :alt="announcement.title"
          class="w-full h-full object-cover"
        />
        <!-- Dark overlay for better text readability -->
        <div class="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/90 to-blue-900/90"></div>
      </div>

      <!-- Animated Background Pattern (on top of image) -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
        <div class="absolute top-0 right-0 w-96 h-96 bg-green-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
        <div class="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div class="container mx-auto px-4 relative z-10">
        <!-- Breadcrumb -->
        <nav class="flex items-center space-x-2 text-blue-200 text-sm mb-6 justify-center">
          <NuxtLink to="/" class="hover:text-white transition-colors">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/announcements" class="hover:text-white transition-colors">Announcements</NuxtLink>
          <span>/</span>
          <span class="text-white">{{ announcement.id }}</span>
        </nav>

        <!-- Status Badge -->
        <div class="flex items-center justify-center mb-6 animate-fade-in">
          <div class="flex items-center space-x-3">
            <span class="px-4 py-2 rounded-full text-sm font-semibold shadow-lg backdrop-blur-sm" :class="getStatusClass(announcement)">
              <span class="inline-block w-2 h-2 rounded-full mr-2 animate-pulse" :class="getStatusDotClass(announcement)"></span>
              {{ getStatus(announcement) }}
            </span>
          </div>
        </div>

        <!-- Title with Animation -->
        <h1 class="text-3xl md:text-5xl font-extrabold text-white text-center mb-6 leading-tight animate-slide-up px-4">
          {{ announcement.title }}
        </h1>

        <!-- Date Range with Icons -->
        <div class="flex flex-wrap items-center justify-center gap-6 text-blue-100 animate-slide-up animation-delay-200">
          <div class="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span class="font-medium">{{ announcement.publishDateFormatted }}</span>
          </div>
          <span class="text-blue-300">→</span>
          <div class="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="font-medium">{{ announcement.endDateFormatted }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container mx-auto px-4 pb-16 -mt-8" v-if="announcement">
      <div class="max-w-5xl mx-auto">
        <!-- Main Content Card -->
        <div class="bg-white rounded-2xl shadow-2xl overflow-hidden mb-8 transform hover:scale-[1.01] transition-transform duration-300">
          <!-- Content Header -->
          <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
            <div class="flex items-center space-x-3 text-white">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
              <h2 class="text-2xl font-bold">Announcement Details</h2>
            </div>
          </div>

          <!-- Parsed Content -->
          <div class="p-8 md:p-12">
            <div v-if="parsedContent">
              <!-- Introduction -->
              <div v-if="parsedContent.intro" class="mb-8 text-lg text-gray-700 leading-relaxed bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                <p>{{ parsedContent.intro }}</p>
              </div>

              <!-- Office Hours & Fee Card -->
              <div v-if="parsedContent.officeHours || parsedContent.fee" class="grid md:grid-cols-2 gap-6 mb-8">
                <div v-if="parsedContent.officeHours" class="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div class="flex items-center mb-3">
                    <div class="bg-green-600 p-3 rounded-lg mr-4">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800">Office Hours</h3>
                  </div>
                  <p class="text-gray-700 font-semibold text-lg">{{ parsedContent.officeHours }}</p>
                  <p class="text-sm text-gray-600 mt-2">All working days</p>
                </div>

                <div v-if="parsedContent.fee" class="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div class="flex items-center mb-3">
                    <div class="bg-amber-600 p-3 rounded-lg mr-4">
                      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800">Application Fee</h3>
                  </div>
                  <p class="text-3xl font-bold text-amber-600">{{ parsedContent.fee }}</p>
                  <p class="text-sm text-gray-600 mt-2">One-time payment</p>
                </div>
              </div>

              <!-- Classes Available -->
              <div v-if="parsedContent.classes" class="mb-8 bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
                <div class="flex items-center mb-4">
                  <div class="bg-purple-600 p-3 rounded-lg mr-4">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 class="text-xl font-bold text-gray-800">Classes Available</h3>
                </div>
                <p class="text-lg font-semibold text-purple-700">{{ parsedContent.classes }}</p>
              </div>

              <!-- Documents Required - Immediate -->
              <div v-if="parsedContent.documentsImmediate && parsedContent.documentsImmediate.length > 0" class="mb-8">
                <div class="flex items-center mb-6">
                  <div class="bg-blue-600 p-3 rounded-lg mr-4">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-800">Documents Required at Admission</h3>
                    <p class="text-sm text-gray-600">Please bring the following documents</p>
                  </div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                  <div 
                    v-for="(doc, index) in parsedContent.documentsImmediate" 
                    :key="index"
                    class="flex items-start space-x-4 p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all group"
                  >
                    <div class="flex-shrink-0 mt-1">
                      <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {{ index + 1 }}
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-gray-800 font-medium leading-relaxed" v-html="formatDocumentText(doc)"></p>
                    </div>
                    <div class="flex-shrink-0">
                      <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Documents Required - Later -->
              <div v-if="parsedContent.documentsLater && parsedContent.documentsLater.length > 0" class="mb-8">
                <div class="flex items-center mb-6">
                  <div class="bg-indigo-600 p-3 rounded-lg mr-4">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-800">Documents Required After 6 Months</h3>
                    <p class="text-sm text-gray-600">Submit these within six months from admission date</p>
                  </div>
                </div>
                
                <div class="space-y-4">
                  <div 
                    v-for="(doc, index) in parsedContent.documentsLater" 
                    :key="index"
                    class="flex items-start space-x-4 p-4 bg-indigo-50 border-2 border-indigo-200 rounded-xl hover:shadow-md transition-all"
                  >
                    <div class="flex-shrink-0 mt-1">
                      <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p class="text-gray-800 font-medium leading-relaxed flex-1">{{ doc }}</p>
                  </div>
                </div>
              </div>

              <!-- Important Notice -->
              <div v-if="parsedContent.importantNotice" class="mb-8">
                <div class="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 rounded-r-xl p-6 shadow-lg animate-pulse-slow">
                  <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0">
                      <div class="bg-red-500 p-3 rounded-lg">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                    </div>
                    <div class="flex-1">
                      <h3 class="text-xl font-bold text-red-800 mb-2">IMPORTANT NOTICE</h3>
                      <p class="text-red-700 font-semibold text-lg">{{ parsedContent.importantNotice }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Additional Info -->
              <div v-if="parsedContent.additionalInfo" class="bg-gray-50 border-2 border-gray-200 rounded-xl p-6">
                <p class="text-gray-700 text-center italic">{{ parsedContent.additionalInfo }}</p>
              </div>
            </div>

            <!-- Fallback for non-parsed content -->
            <div v-else class="prose prose-lg max-w-none">
              <p class="text-lg text-gray-700 leading-relaxed whitespace-pre-line">{{ announcement.content }}</p>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="grid md:grid-cols-3 gap-4 mb-8">
          <!-- Show Apply Now button only for admission-related announcements -->
          <NuxtLink 
            v-if="isAdmissionRelated"
            to="/admissions/form" 
            class="group bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-bold text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Apply Now</span>
            <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </NuxtLink>

          <!-- Always show Contact Us button -->
          <NuxtLink 
            to="/contact" 
            :class="[
              'group bg-white hover:bg-blue-50 text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl font-bold text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2',
              isAdmissionRelated ? '' : 'md:col-span-2'
            ]"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>Contact Us</span>
          </NuxtLink>

          <!-- Always show Print button -->
          <button 
            @click="printPage"
            class="group bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300 px-8 py-4 rounded-xl font-bold text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Print</span>
          </button>
        </div>

        <!-- Back Button -->
        <div class="flex justify-center">
          <NuxtLink 
            to="/announcements" 
            class="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-semibold text-lg group"
          >
            <svg class="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to All Announcements</span>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Not Found Section -->
    <div class="container mx-auto px-4 py-16" v-else>
      <div class="max-w-2xl mx-auto text-center bg-white rounded-2xl shadow-xl p-12">
        <div class="mb-6">
          <svg class="w-24 h-24 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 class="text-3xl font-bold text-gray-800 mb-4">Announcement Not Found</h2>
        <p class="text-gray-600 mb-8 text-lg">The announcement you are looking for may have been removed or does not exist.</p>
        <NuxtLink 
          to="/announcements" 
          class="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Return to Announcements
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAnnouncementsStore } from '~/composables/useAnnouncementsStore';

const route = useRoute();
const { getAnnouncementById } = useAnnouncementsStore();

// Get the announcement by ID from the route params
const announcement = ref(null);

onMounted(() => {
  try {
    const result = getAnnouncementById(route.params.id);
    announcement.value = result;
  } catch (error) {
    console.error('Error fetching announcement:', error);
  }
});

// Parse announcement content for structured display
const parsedContent = computed(() => {
  if (!announcement.value) return null;
  
  const content = announcement.value.content;
  
  // Try to parse structured admission announcement
  const result = {
    intro: null,
    classes: null,
    officeHours: null,
    fee: null,
    documentsImmediate: [],
    documentsLater: [],
    importantNotice: null,
    additionalInfo: null
  };
  
  // Extract intro line
  const introMatch = content.match(/^(.+?)(?=\n\n|Documents Required)/s);
  if (introMatch) {
    result.intro = introMatch[1].trim();
    
    // Extract classes
    const classesMatch = result.intro.match(/Classes?\s+([^\n]+)/i);
    if (classesMatch) {
      result.classes = classesMatch[1].trim();
    }
    
    // Extract office hours
    const hoursMatch = result.intro.match(/(\d+:\d+\s*(?:am|pm)\s*to\s*\d+:\d+\s*(?:am|pm))/i);
    if (hoursMatch) {
      result.officeHours = hoursMatch[1].trim();
    }
    
    // Extract fee
    const feeMatch = result.intro.match(/₹\s*(\d+)/);
    if (feeMatch) {
      result.fee = `₹${feeMatch[1]}`;
    }
  }
  
  // Extract immediate documents
  const immediateDocsMatch = content.match(/Documents Required at the Time of Admission:(.+?)(?=Documents Required after|IMPORTANT NOTICE|$)/s);
  if (immediateDocsMatch) {
    const docsList = immediateDocsMatch[1].trim();
    result.documentsImmediate = docsList
      .split(/\n/)
      .filter(line => /^\d+\./.test(line.trim()))
      .map(line => line.replace(/^\d+\.\s*/, '').trim());
  }
  
  // Extract later documents
  const laterDocsMatch = content.match(/Documents Required after Six Months from the Date of Admission:(.+?)(?=IMPORTANT NOTICE|For more information|$)/s);
  if (laterDocsMatch) {
    const docsList = laterDocsMatch[1].trim();
    result.documentsLater = docsList
      .split(/\n/)
      .filter(line => /^\d+\./.test(line.trim()))
      .map(line => line.replace(/^\d+\.\s*/, '').trim());
  }
  
  // Extract important notice
  const noticeMatch = content.match(/IMPORTANT NOTICE:(.+?)(?=\n\n|For more information|$)/s);
  if (noticeMatch) {
    result.importantNotice = noticeMatch[1].trim();
  }
  
  // Extract additional info
  const additionalMatch = content.match(/For more information,(.+?)$/s);
  if (additionalMatch) {
    result.additionalInfo = 'For more information,' + additionalMatch[1].trim();
  }
  
  // If we found structured content, return it
  if (result.documentsImmediate.length > 0 || result.documentsLater.length > 0) {
    return result;
  }
  
  // Otherwise return null to use fallback display
  return null;
});

// Check if announcement is admission-related
const isAdmissionRelated = computed(() => {
  if (!announcement.value) return false;
  const title = announcement.value.title.toLowerCase();
  const content = announcement.value.content.toLowerCase();
  return title.includes('admission') || content.includes('admission') || parsedContent.value !== null;
});

// Format document text with highlighting
const formatDocumentText = (text) => {
  // Highlight important parts
  text = text.replace(/(ORIGINAL|Xerox Copy)/gi, '<span class="text-red-600 font-bold">$1</span>');
  text = text.replace(/(Minimum Age criteria[^)]+\))/gi, '<span class="text-blue-600 font-semibold italic">$1</span>');
  return text;
};

// Get status from dates
const getStatus = (announcement) => {
  const today = new Date();
  const publishDate = new Date(announcement.publishDate);
  const endDate = new Date(announcement.endDate);
  
  if (publishDate > today) {
    return 'Upcoming';
  } else if (endDate < today) {
    return 'Expired';
  } else {
    return 'Active Now';
  }
};

// Get status class for styling
const getStatusClass = (announcement) => {
  const status = getStatus(announcement);
  
  if (status === 'Upcoming') {
    return 'bg-blue-500/90 text-white';
  } else if (status === 'Expired') {
    return 'bg-gray-500/90 text-white';
  } else {
    return 'bg-green-500/90 text-white';
  }
};

// Get status dot class
const getStatusDotClass = (announcement) => {
  const status = getStatus(announcement);
  
  if (status === 'Upcoming') {
    return 'bg-blue-200';
  } else if (status === 'Expired') {
    return 'bg-gray-200';
  } else {
    return 'bg-green-200';
  }
};

// Print page function
const printPage = () => {
  window.print();
};

// Set page metadata
useHead({
  title: announcement.value 
    ? `${announcement.value.title} - Nishkalanka Mata English School`
    : 'Announcement - Nishkalanka Mata English School',
  meta: [
    { 
      name: 'description', 
      content: announcement.value 
        ? announcement.value.content.slice(0, 160)
        : 'View announcement details.'
    }
  ]
});
</script>

<style scoped>
/* Custom Animations */
@keyframes blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.95;
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}

.animate-slide-up {
  animation: slide-up 0.8s ease-out;
}

.animation-delay-200 {
  animation-delay: 0.2s;
  animation-fill-mode: both;
}

.animate-pulse-slow {
  animation: pulse-slow 3s ease-in-out infinite;
}

/* Print Styles */
@media print {
  .bg-gradient-to-br,
  .bg-gradient-to-r,
  nav,
  button {
    display: none !important;
  }
  
  .container {
    max-width: 100% !important;
  }
  
  .shadow-2xl,
  .shadow-xl,
  .shadow-lg {
    box-shadow: none !important;
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .grid.md\:grid-cols-2 {
    grid-template-columns: 1fr;
  }
  
  .grid.md\:grid-cols-3 {
    grid-template-columns: 1fr;
  }
}
</style>

