<template>
    <div class="min-h-screen flex flex-col">
      <AppHeader />
      
      <main class="flex-grow bg-[#F1F5F9]">
        <slot /> <!-- This is where page content will be injected -->
      </main>
      
      <AppFotter />
      <JsonLdSchool />
    </div>
  </template>
  
  <script setup>
  import { onMounted } from 'vue';
  import { useAuth } from '~/composables/useAuth';

  const { ensureSessionPersistence } = useAuth();

  // Ensure authentication state is checked on layout mount
  onMounted(async () => {
    await ensureSessionPersistence();
  });

  // This automatically applies to all pages unless they specify another layout
  useHead({
    link: [
      { rel: 'icon', type: 'image/png', href: '/images/nshk_logo.png' }
    ]
  })
  </script>