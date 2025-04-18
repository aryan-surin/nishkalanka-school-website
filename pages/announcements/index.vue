<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">School Announcements</h1>
        <p class="text-xl text-white text-center mt-4">
          Important updates and notifications for students, parents, and staff
        </p>
      </div>
    </div>

    <!-- Announcements Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-6xl mx-auto">
        <!-- Filters -->
        <div class="flex flex-wrap gap-4 mb-8 items-center">
          <div class="flex-grow">
            <input 
              type="text" 
              v-model="searchQuery" 
              placeholder="Search announcements..." 
              class="px-4 py-2 border rounded-md w-full max-w-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div class="flex gap-2">
            <button 
              @click="activeFilter = 'all'" 
              class="px-4 py-2 rounded-md text-sm font-medium transition-colors"
              :class="activeFilter === 'all' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'"
            >
              All
            </button>
            <button 
              @click="activeFilter = 'current'" 
              class="px-4 py-2 rounded-md text-sm font-medium transition-colors"
              :class="activeFilter === 'current' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'"
            >
              Current
            </button>
            <button 
              @click="activeFilter = 'upcoming'" 
              class="px-4 py-2 rounded-md text-sm font-medium transition-colors"
              :class="activeFilter === 'upcoming' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'"
            >
              Upcoming
            </button>
            <button 
              @click="activeFilter = 'past'" 
              class="px-4 py-2 rounded-md text-sm font-medium transition-colors"
              :class="activeFilter === 'past' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'"
            >
              Past
            </button>
          </div>
        </div>
        
        <!-- Debug info - remove in production -->
        <div class="bg-yellow-100 p-4 mb-6 rounded-md text-sm" v-if="announcements.length === 0">
          <p><strong>No announcements found!</strong> Please check that the useAnnouncementsStore.js file is correctly implemented.</p>
        </div>
        
        <!-- Announcements Table -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Title
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Publish Date
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    End Date
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-if="filteredAnnouncements.length === 0">
                  <td colspan="4" class="px-6 py-8 text-center text-gray-500">
                    No announcements found matching your criteria.
                  </td>
                </tr>
                <tr 
                  v-for="announcement in filteredAnnouncements" 
                  :key="announcement.id"
                  class="hover:bg-gray-50 cursor-pointer transition-colors"
                  @click="navigateToAnnouncement(announcement.id)"
                >
                  <td class="px-6 py-4">
                    <div class="text-sm font-medium text-primary max-w-xs truncate">{{ announcement.title }}</div>
                    <div class="text-sm text-gray-500 max-w-xs line-clamp-1">{{ announcement.content }}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ announcement.publishDateFormatted }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ announcement.endDateFormatted }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span 
                      class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                      :class="getStatusClass(announcement)"
                    >
                      {{ getStatus(announcement) }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAnnouncementsStore } from '~/composables/useAnnouncementsStore';

const router = useRouter();
const { getAllAnnouncements } = useAnnouncementsStore();
const announcements = ref([]);

// Search and filter
const searchQuery = ref('');
const activeFilter = ref('all');

onMounted(() => {
  // Fetch announcements on mount
  try {
    announcements.value = getAllAnnouncements();
    console.log('Loaded announcements:', announcements.value);
  } catch (error) {
    console.error('Error loading announcements:', error);
  }
});

// Filter announcements based on search query and active filter
const filteredAnnouncements = computed(() => {
  let filtered = announcements.value;
  
  // Apply search filter if query exists
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(a => 
      a.title.toLowerCase().includes(query) || 
      a.content.toLowerCase().includes(query)
    );
  }
  
  // Apply status filter
  const today = new Date();
  
  if (activeFilter.value === 'current') {
    filtered = filtered.filter(a => {
      const publishDate = new Date(a.publishDate);
      const endDate = new Date(a.endDate);
      return publishDate <= today && endDate >= today;
    });
  } else if (activeFilter.value === 'upcoming') {
    filtered = filtered.filter(a => {
      const publishDate = new Date(a.publishDate);
      return publishDate > today;
    });
  } else if (activeFilter.value === 'past') {
    filtered = filtered.filter(a => {
      const endDate = new Date(a.endDate);
      return endDate < today;
    });
  }
  
  return filtered;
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

// Navigate to announcement detail
const navigateToAnnouncement = (id) => {
  console.log('Navigating to announcement:', id);
  router.push(`/announcements/${id}`);
};

// Set page metadata
useHead({
  title: 'Announcements - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Important announcements and notifications from Nishkalanka Mata English School for students, parents, and staff.' }
  ]
});
</script>
