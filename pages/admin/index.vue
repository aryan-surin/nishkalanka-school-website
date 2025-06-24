<template>
  <AdminLayout>
    <div>
      <div class="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-lg shadow">
          <div class="flex items-center">
            <div class="bg-blue-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div class="ml-4">
              <h2 class="text-lg font-semibold text-gray-700">Total Applications</h2>
              <p class="text-3xl font-bold text-gray-800">{{ totalApplications }}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white p-6 rounded-lg shadow">
          <div class="flex items-center">
            <div class="bg-green-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div class="ml-4">
              <h2 class="text-lg font-semibold text-gray-700">Submitted</h2>
              <p class="text-3xl font-bold text-gray-800">{{ submittedApplications }}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white p-6 rounded-lg shadow">
          <div class="flex items-center">
            <div class="bg-yellow-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="ml-4">
              <h2 class="text-lg font-semibold text-gray-700">In Draft</h2>
              <p class="text-3xl font-bold text-gray-800">{{ draftApplications }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-white shadow rounded-lg overflow-hidden">
        <div class="p-6 border-b flex justify-between items-center">
          <h2 class="text-xl font-bold text-gray-800">Recent Applications</h2>
          <NuxtLink to="/admin/applications" class="text-primary hover:underline">View All</NuxtLink>
        </div>
        <AdminApplicationTable />
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useSupabase } from '~/composables/useSupabase';
import AdminLayout from '~/components/admin/AdminLayout.vue';
import AdminApplicationTable from '~/components/admin/AdminApplicationTable.vue';

// Page metadata
useHead({
  title: 'Admin Dashboard - Nishkalanka Mata English School',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
});

// State
const totalApplications = ref(0);
const submittedApplications = ref(0);
const draftApplications = ref(0);

// Supabase client
const { supabase } = useSupabase();

// Load dashboard data
const loadDashboardData = async () => {
  try {
    // Get total count
    const { count: totalCount, error: totalError } = await supabase
      .from('admissions')
      .select('*', { count: 'exact', head: true });
    
    if (totalError) throw totalError;
    totalApplications.value = totalCount;
    
    // Get submitted count
    const { count: submittedCount, error: submittedError } = await supabase
      .from('admissions')
      .select('*', { count: 'exact', head: true })
      .eq('is_submitted', true);
    
    if (submittedError) throw submittedError;
    submittedApplications.value = submittedCount;
    
    // Calculate draft count
    draftApplications.value = totalApplications.value - submittedApplications.value;
    
  } catch (error) {
    console.error('Error loading dashboard data:', error);
  }
};

onMounted(async () => {
  await loadDashboardData();
});
</script>
