<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">School News</h1>
        <p class="text-xl text-white text-center mt-4">
          Stay updated with all events and happenings at our school
        </p>
      </div>
    </div>

    <!-- News Content -->
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-6xl mx-auto">
        <!-- News Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <NewsCard 
            v-for="newsItem in newsItems" 
            :key="newsItem.id"
            :id="newsItem.id"
            :image="newsItem.image"
            :imageAlt="newsItem.title"
            :date="newsItem.date"
            :title="newsItem.title"
            :content="newsItem.content"
            :images="newsItem.images"
            :fullContent="newsItem.fullContent"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import NewsCard from '~/components/news/NewsCard.vue';
import { useNewsStore } from '~/composables/useNewsStore';

// Get news items from the global store
const { newsItems } = useNewsStore();

// Set page metadata
useHead({
  title: 'News - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Latest news and updates from Nishkalanka Mata English School including school events, achievements, and announcements.' }
  ]
});
</script>
