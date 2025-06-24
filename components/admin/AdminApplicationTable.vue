<template>
  <div class="overflow-x-auto">
    <!-- Filters Section -->
    <div class="p-4 bg-gray-50 border-b">
      <div class="flex flex-wrap gap-4 items-center justify-between">
        <div class="flex items-center space-x-4">
          <!-- Search by name -->
          <div class="flex items-center">
            <div class="relative">
              <input
                type="text"
                v-model="searchQuery"
                placeholder="Search by name..."
                class="pl-10 pr-4 py-2 border rounded-md focus:ring-1 focus:ring-primary focus:border-primary"
              />
              <div class="absolute left-3 top-2.5 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
          
          <!-- Filter by status -->
          <div class="flex items-center">
            <label class="mr-2 text-sm text-gray-600">Status:</label>
            <select 
              v-model="statusFilter" 
              class="border rounded-md px-3 py-2 focus:ring-1 focus:ring-primary focus:border-primary"
            >
              <option value="all">All</option>
              <option value="true">Submitted</option>
              <option value="false">Draft</option>
            </select>
          </div>
        </div>
        
        <!-- Refresh button -->
        <button 
          @click="loadApplications"
          class="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
          :disabled="isLoading"
        >
          <svg v-if="isLoading" class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>
    </div>
    
    <!-- Table -->
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-gray-50">
        <tr>
          <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            <button @click="sortBy('form_data->fullName')" class="flex items-center">
              Name
              <svg v-if="sortField === 'form_data->fullName'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path v-if="sortDirection === 'asc'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </th>
          <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Email
          </th>
          <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            <button @click="sortBy('created_at')" class="flex items-center">
              Created
              <svg v-if="sortField === 'created_at'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path v-if="sortDirection === 'asc'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </th>
          <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Status
          </th>
          <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        <tr v-if="isLoading" class="text-center">
          <td colspan="5" class="px-6 py-4">
            <div class="flex justify-center">
              <div class="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-primary"></div>
            </div>
          </td>
        </tr>
        <tr v-else-if="applications.length === 0" class="text-center">
          <td colspan="5" class="px-6 py-4 text-gray-500">
            No applications found
          </td>
        </tr>
        <tr v-for="app in applications" :key="app.id" @click="selectApplication(app)" class="hover:bg-gray-50 cursor-pointer">
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm font-medium text-gray-900">
              {{ getApplicationName(app) }}
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm text-gray-500">{{ app.email }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm text-gray-500">{{ formatDate(app.created_at) }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span :class="getStatusClass(app.is_submitted)">
              {{ app.is_submitted ? 'Submitted' : 'Draft' }}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
            <button @click.stop="viewDetail(app)" class="text-primary hover:text-blue-900">View</button>
          </td>
        </tr>
      </tbody>
    </table>
    
    <!-- Pagination -->
    <div class="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
      <div class="flex justify-between items-center">
        <div class="text-sm text-gray-700">
          Showing <span class="font-medium">{{ applications.length }}</span> of <span class="font-medium">{{ totalApplications }}</span> applications
        </div>
        <div class="flex-1 flex justify-end">
          <button 
            @click="loadMoreApplications"
            class="ml-3 inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            :disabled="isLoading || !hasMoreToLoad"
          >
            {{ isLoading ? 'Loading...' : 'Load More' }}
          </button>
        </div>
      </div>
    </div>
    
    <!-- Application Detail Modal -->
    <div v-if="showDetailModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] flex flex-col">
        <div class="p-4 border-b flex justify-between items-center">
          <h3 class="font-medium text-lg">Application Details</h3>
          <button @click="showDetailModal = false" class="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="p-4 overflow-auto flex-1">
          <AdminApplicationDetail 
            :application="selectedApplication"
            @close="showDetailModal = false"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useSupabase } from '~/composables/useSupabase';
import AdminApplicationDetail from '~/components/admin/AdminApplicationDetail.vue';

// Table state
const applications = ref([]);
const isLoading = ref(true);
const searchQuery = ref('');
const statusFilter = ref('all');
const hasMoreToLoad = ref(true);
const sortField = ref('created_at');
const sortDirection = ref('desc');
const pageSize = 10;
const currentPage = ref(1);
const totalApplications = ref(0);

// Detail modal state
const showDetailModal = ref(false);
const selectedApplication = ref(null);

// Supabase client
const { supabase } = useSupabase();

// Format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

// Get application name
const getApplicationName = (app) => {
  if (app.form_data && app.form_data.fullName) {
    return app.form_data.fullName;
  }
  return 'Unnamed Applicant';
};

// Get status class for badges
const getStatusClass = (isSubmitted) => {
  return isSubmitted
    ? 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800'
    : 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800';
};

// Select application for detail view
const selectApplication = (app) => {
  selectedApplication.value = app;
  showDetailModal.value = true;
};

// View application detail
const viewDetail = (app) => {
  selectApplication(app);
};

// Sort table
const sortBy = (field) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortField.value = field;
    sortDirection.value = 'asc';
  }
  
  loadApplications();
};

// Load applications
const loadApplications = async (loadMore = false) => {
  isLoading.value = true;
  
  if (!loadMore) {
    currentPage.value = 1;
    applications.value = [];
  }

  try {
    let query = supabase.from('admissions').select('*', { count: 'exact' });
    
    // Apply status filter if not 'all'
    if (statusFilter.value !== 'all') {
      query = query.eq('is_submitted', statusFilter.value === 'true');
    }

    // Apply search query
    if (searchQuery.value) {
      query = query.ilike('form_data->>fullName', `%${searchQuery.value}%`);
    }
    
    // Apply sorting
    query = query.order(sortField.value, { ascending: sortDirection.value === 'asc' });

    // Apply pagination
    const from = (currentPage.value - 1) * pageSize;
    const to = from + pageSize - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;
    
    if (error) throw error;
    
    if (loadMore) {
      applications.value = [...applications.value, ...data];
    } else {
      applications.value = data;
    }

    totalApplications.value = count;
    hasMoreToLoad.value = applications.value.length < totalApplications.value;
    
  } catch (error) {
    console.error('Error loading applications:', error);
  } finally {
    isLoading.value = false;
  }
};

// Load more applications
const loadMoreApplications = () => {
  if (hasMoreToLoad.value) {
    currentPage.value++;
    loadApplications(true);
  }
};

// Watch for filter changes to reload data
watch([searchQuery, statusFilter], () => {
  loadApplications();
});

onMounted(() => {
  loadApplications();
});
</script>
