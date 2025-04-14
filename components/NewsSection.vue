<template>
  <section class="py-16 bg-secondary">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-primary mb-2">News & Announcements</h2>
        <div class="w-24 h-1 bg-accent mx-auto mb-4"></div>
        <p class="text-gray-600 max-w-2xl mx-auto">Stay updated with the latest happenings at our school</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- News Cards - Now using sliced items to show only the first two -->
        <NewsCard 
          v-for="newsItem in newsItems.slice(0, 2)" 
          :key="newsItem.id"
          :id="newsItem.id"
          :image="newsItem.image"
          :imageAlt="newsItem.imageAlt || newsItem.title"
          :date="newsItem.date"
          :title="newsItem.title"
          :content="newsItem.content"
          :images="newsItem.images"
          :fullContent="newsItem.fullContent"
        />
        
        <!-- Announcements Card -->
        <AnnouncementsCard :announcements="announcements" />
      </div>
      
      <!-- Calendar Highlights -->
      <div class="mt-12 text-center">
        <NuxtLink to="/calendar" class="inline-flex items-center text-primary font-bold hover:underline">
          View School Calendar
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import NewsCard from './news/NewsCard.vue';
import AnnouncementsCard from './news/AnnouncementsCard.vue';
import { useNewsStore } from '~/composables/useNewsStore';

// Get news items from the global store
const { newsItems } = useNewsStore();

// Announcements data
const announcements = [
  {
    date: 'June 15, 2024',
    content: 'Summer vacation begins. School reopens on July 15, 2024.'
  },
  {
    date: 'May 25, 2024',
    content: 'Final examination results to be declared on our website.'
  },
  {
    date: 'May 20, 2024',
    content: 'Parent-teacher meeting for all classes.'
  }
];
</script>
