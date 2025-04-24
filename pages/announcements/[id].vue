<template>
  <div>
    <!-- Debugging info (remove this in production) -->
    <!-- <div v-if="debugMode" class="bg-yellow-100 p-4 text-sm border-l-4 border-yellow-500">
      <p><strong>Debug Info:</strong></p>
      <p>Route ID: {{ route.params.id }}</p>
      <p>Announcement Found: {{ announcement ? 'Yes' : 'No' }}</p>
    </div> -->

    <!-- Hero Section -->
    <div class="bg-primary py-16 mb-8 relative" v-if="announcement">
      <div class="absolute inset-0 bg-black opacity-40"></div>
      <div class="container mx-auto px-4 relative z-10">
        <div class="flex items-center justify-center mb-4">
          <span class="px-3 py-1 rounded-full text-xs" :class="getStatusClass(announcement)">
            {{ getStatus(announcement) }}
          </span>
        </div>
        <h1 class="text-4xl font-bold text-white text-center">{{ announcement.title }}</h1>
        <p class="text-accent font-semibold text-center mt-4">
          {{ announcement.publishDateFormatted }} - {{ announcement.endDateFormatted }}
        </p>
      </div>
    </div>

    <!-- Announcement Content -->
    <div class="container mx-auto px-4 py-8" v-if="announcement">
      <div class="max-w-3xl mx-auto">
        <!-- Content Section -->
        <div class="bg-white p-8 rounded-lg shadow-md mb-8">
          <div class="prose prose-lg max-w-none">
            <p class="text-lg">{{ announcement.content }}</p>
          </div>
          
          <!-- Metadata -->
          <div class="mt-8 pt-6 border-t border-gray-200">
            <div class="flex flex-wrap gap-4 text-sm text-gray-600">
              <div>
                <span class="font-semibold">Published:</span> {{ announcement.publishDateFormatted }}
              </div>
              <div>
                <span class="font-semibold">Valid Until:</span> {{ announcement.endDateFormatted }}
              </div>
            </div>
          </div>
        </div>
        
        <!-- Navigation links -->
        <div class="flex justify-between items-center pt-8 border-t border-gray-200">
          <NuxtLink to="/announcements" class="inline-flex items-center text-primary hover:underline">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to All Announcements
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Not Found -->
    <div class="container mx-auto px-4 py-16 text-center" v-else>
      <div class="max-w-2xl mx-auto">
        <h2 class="text-2xl font-bold text-primary mb-4">Announcement Not Found</h2>
        <p class="text-gray-600 mb-8">The announcement you are looking for may have been removed or does not exist.</p>
        <NuxtLink to="/announcements" class="inline-flex items-center bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-colors">
          Return to Announcements
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAnnouncementsStore } from '~/composables/useAnnouncementsStore';

const route = useRoute();
const { getAnnouncementById } = useAnnouncementsStore();
const debugMode = ref(true); // Set to false in production

// Get the announcement by ID from the route params
const announcement = ref(null);

onMounted(() => {
  // Use try-catch to handle any errors during data fetching
  try {
    console.log('Route params ID:', route.params.id);
    const result = getAnnouncementById(route.params.id);
    console.log('Found announcement:', result);
    announcement.value = result;
  } catch (error) {
    console.error('Error fetching announcement:', error);
  }
});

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
    return 'Active';
  }
};

// Get status class for styling
const getStatusClass = (announcement) => {
  const status = getStatus(announcement);
  
  if (status === 'Upcoming') {
    return 'bg-blue-100 text-blue-800';
  } else if (status === 'Expired') {
    return 'bg-gray-100 text-gray-800';
  } else {
    return 'bg-green-100 text-green-800';
  }
};

// Set page metadata
useHead({
  title: announcement.value 
    ? `${announcement.value.title} - Nishkalanka Mata English School`
    : 'Announcement Not Found - Nishkalanka Mata English School',
  meta: [
    { 
      name: 'description', 
      content: announcement.value 
        ? announcement.value.content.slice(0, 160)
        : 'The requested announcement was not found.'
    }
  ]
});
</script>
