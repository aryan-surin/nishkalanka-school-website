<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
    <!-- Users Metric -->
    <div class="bg-white rounded-lg shadow p-6">
      <div class="flex justify-between items-start">
        <div>
          <h3 class="text-gray-500 text-sm font-medium">Total Users</h3>
          <div class="mt-2 flex items-baseline">
            <p class="text-3xl font-semibold text-gray-900">{{ userCount }}</p>
            <p :class="['ml-2 text-sm', userGrowth > 0 ? 'text-green-600' : 'text-red-600']">
              <span>{{ userGrowth > 0 ? '+' : '' }}{{ userGrowth }}%</span>
            </p>
          </div>
        </div>
        <div class="bg-blue-50 p-3 rounded-md">
          <svg class="h-6 w-6 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
      </div>
      <div class="mt-4">
        <button @click="viewUserDetails" class="text-sm text-blue-600 hover:text-blue-800">View details →</button>
      </div>
    </div>

    <!-- Applications Metric -->
    <div class="bg-white rounded-lg shadow p-6">
      <div class="flex justify-between items-start">
        <div>
          <h3 class="text-gray-500 text-sm font-medium">Total Applications</h3>
          <div class="mt-2 flex items-baseline">
            <p class="text-3xl font-semibold text-gray-900">{{ applicationCount }}</p>
            <p :class="['ml-2 text-sm', applicationGrowth > 0 ? 'text-green-600' : 'text-red-600']">
              <span>{{ applicationGrowth > 0 ? '+' : '' }}{{ applicationGrowth }}%</span>
            </p>
          </div>
        </div>
        <div class="bg-green-50 p-3 rounded-md">
          <svg class="h-6 w-6 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      </div>
      <div class="mt-4">
        <button @click="viewApplications" class="text-sm text-blue-600 hover:text-blue-800">View details →</button>
      </div>
    </div>

    <!-- Errors Metric -->
    <div class="bg-white rounded-lg shadow p-6">
      <div class="flex justify-between items-start">
        <div>
          <h3 class="text-gray-500 text-sm font-medium">System Errors</h3>
          <div class="mt-2 flex items-baseline">
            <p class="text-3xl font-semibold text-gray-900">{{ errorCount }}</p>
            <p :class="['ml-2 text-sm', errorGrowth < 0 ? 'text-green-600' : 'text-red-600']">
              <span>{{ errorGrowth > 0 ? '+' : '' }}{{ errorGrowth }}%</span>
            </p>
          </div>
        </div>
        <div class="bg-red-50 p-3 rounded-md">
          <svg class="h-6 w-6 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
      <div class="mt-4">
        <button @click="viewErrors" class="text-sm text-blue-600 hover:text-blue-800">View details →</button>
      </div>
    </div>
  </div>

  <!-- User Details Modal -->
  <div v-if="showUserDetails" class="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-xl">
      <div class="flex justify-between items-center p-4 border-b">
        <h2 class="text-lg font-semibold">User Information</h2>
        <button @click="showUserDetails = false" class="text-gray-500 hover:text-gray-700">
          <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div class="p-4 overflow-auto max-h-[60vh]">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provider</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Sign In</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in users" :key="user.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ user.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ user.provider }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatDate(user.last_sign_in) }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button class="text-blue-600 hover:text-blue-900 mr-3">View</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useSupabase } from '~/composables/useSupabase';

// Metrics state
const userCount = ref(0);
const applicationCount = ref(0);
const errorCount = ref(0);
const userGrowth = ref(5.2);
const applicationGrowth = ref(12.8);
const errorGrowth = ref(-3.6);

// User details
const users = ref([]);
const showUserDetails = ref(false);

// Get Supabase client
const { client: supabase } = useSupabase();

// Format date for display
const formatDate = (dateString) => {
  if (!dateString) return 'Never';
  const date = new Date(dateString);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
};

// Load user metrics
const loadMetrics = async () => {
  try {
    // Get user count
    const { data: userData, error: userError } = await supabase
      .from('auth.users')
      .select('count');
      
    if (!userError) {
      userCount.value = userData?.count || 0;
    }
    
    // Get application count
    const { data: appData, error: appError } = await supabase
      .from('admissions')
      .select('count');
      
    if (!appError) {
      applicationCount.value = appData?.count || 0;
    }
    
    // You would typically get error counts from your logging system
    // This is a placeholder
    errorCount.value = 12;
    
  } catch (error) {
    console.error('Error loading metrics:', error);
  }
};

// Fetch user details
const fetchUserDetails = async () => {
  try {
    const { data, error } = await supabase
      .from('auth.users')
      .select('id, email, created_at, last_sign_in_at, app_metadata');
      
    if (!error && data) {
      users.value = data.map(user => ({
        id: user.id,
        email: user.email,
        provider: user.app_metadata?.provider || 'email',
        last_sign_in: user.last_sign_in_at
      }));
    }
  } catch (error) {
    console.error('Error fetching user details:', error);
  }
};

// View handlers
const viewUserDetails = async () => {
  await fetchUserDetails();
  showUserDetails.value = true;
};

const viewApplications = () => {
  // Navigate to applications page
  navigateTo('/admin/applications');
};

const viewErrors = () => {
  // Navigate to error logs page
  navigateTo('/admin/logs');
};

// Initialize
onMounted(() => {
  loadMetrics();
});
</script>
