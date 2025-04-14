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

// In a real app, this would likely come from an API or store
// Using the same mock data structure as in [id].vue
const newsItems = [
  {
    id: '1',
    title: 'Annual Day Celebration',
    date: 'May 15, 2024',
    content: 'Our school\'s Annual Day celebration was a grand success with outstanding performances by students across all grades. The chief guest, Fr. Columbus, praised the students\' talents and dedication.',
    image: '/images/NS1.jpg',
    images: [
      { src: '/images/NS1.jpg', alt: 'Students performing on stage' },
      { src: '/images/NS2.jpg', alt: 'Award ceremony' },
      { src: '/images/NS3.jpg', alt: 'Group photo of participants' }
    ]
  },
  {
    id: '2',
    title: 'Inter-School Science Exhibition',
    date: 'April 28, 2024',
    content: 'Our students showcased their scientific talents at the Inter-School Science Exhibition and won the first prize for their innovative project on sustainable energy solutions.',
    image: '/images/NS3.jpg',
    images: [
      { src: '/images/NS3.jpg', alt: 'Science project display' },
      { src: '/images/NS4.jpg', alt: 'Students explaining their project' },
      { src: '/images/NS2.jpg', alt: 'Award ceremony' }
    ]
  },
  // Add more news items as needed
];

// Set page metadata
useHead({
  title: 'News - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Latest news and updates from Nishkalanka Mata English School including school events, achievements, and announcements.' }
  ]
});
</script>
