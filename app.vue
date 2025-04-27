<script setup>
useHead({
  link: [
    { rel: 'icon', type: 'image/png', href: '/images/nshk_logo.png' }
  ]
})
</script>

<template>
  <div class="font-sans antialiased text-gray-800">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout> 
  </div>
</template>