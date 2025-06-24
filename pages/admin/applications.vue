<template>
  <AdminLayout>
    <div>
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-primary">Student Applications</h1>
        <p class="text-gray-600">View and manage all admission applications</p>
      </div>
      
      <div class="bg-white shadow rounded-lg overflow-hidden">
        <AdminApplicationTable />
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '~/components/admin/AdminLayout.vue';
import AdminApplicationTable from '~/components/admin/AdminApplicationTable.vue';

// Page metadata
useHead({
  title: 'Student Applications - Nishkalanka Mata English School',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
});
</script>
