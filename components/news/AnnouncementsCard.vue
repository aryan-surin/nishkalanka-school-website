<template>
  <div class="bg-primary rounded-lg shadow-md overflow-hidden">
    <div class="p-6 text-white h-full flex flex-col">
      <h3 class="font-bold text-xl border-b border-white/30 pb-4 mb-6">{{ title }}</h3>
      
      <div class="space-y-6 flex-grow">
        <div v-for="(announcement, index) in announcements" :key="index">
          <div class="font-semibold mb-1">{{ announcement.date }}</div>
          <p>{{ announcement.content }}</p>
        </div>
      </div>
      
      <div class="mt-6" v-if="viewAllLink">
        <NuxtLink :to="viewAllLink" class="inline-block text-accent hover:underline">
          {{ viewAllText }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Important Announcements'
  },
  announcements: {
    type: Array,
    required: true
  },
  viewAllLink: {
    type: String,
    default: '/news'
  },
  viewAllText: {
    type: String,
    default: 'View All Announcements'
  }
})
</script>
