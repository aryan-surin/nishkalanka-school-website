<template>
  <section class="py-16 bg-secondary">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-primary mb-2">News & Announcements</h2>
        <div class="w-24 h-1 bg-accent mx-auto mb-4"></div>
        <p class="text-gray-600 max-w-2xl mx-auto">Stay updated with the latest happenings at our school</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- News Cards -->
        <NewsCard 
          v-for="(newsItem) in newsItems" 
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

// Using the same news data structure as in news/index.vue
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
    ],
    fullContent: `
      <p class="mb-4">Our school's Annual Day celebration on May 15, 2024, was a resounding success, showcasing the incredible talents of our students across all grades. The event, themed "Unity in Diversity," brought together our entire school community for an evening of outstanding performances.</p>
      
      <p class="mb-4">The program began with a traditional lamp-lighting ceremony, followed by a welcome address from our Principal, Fr. Columbus. The cultural program featured classical and folk dances, musical performances, skits, and a special choir presentation that captivated the audience.</p>
      
      <p class="mb-4">The highlight of the evening was the magnificent dance drama that portrayed the rich cultural heritage of India. Students from classes 9 and 10 delivered a powerful message about environmental conservation through their thought-provoking skit.</p>
      
      <p class="mb-4">Our chief guest, Fr. Columbus, praised the students' talents and dedication in his address. He emphasized the importance of co-curricular activities in the holistic development of students and commended the school for providing a platform for students to showcase their abilities.</p>
      
      <p class="mb-4">The Annual Day also included an award ceremony, recognizing outstanding achievements in academics, sports, and extracurricular activities. The event concluded with a vote of thanks and the national anthem.</p>
      
      <p>Parents and guests expressed their appreciation for the well-organized event and the high quality of performances. The success of the Annual Day celebration is a testament to the hard work and commitment of our students, teachers, and staff members.</p>
    `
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
    ],
    fullContent: `
      <p class="mb-4">The Inter-School Science Exhibition held on April 28, 2024, at the City Convention Center was a remarkable event where our students demonstrated their scientific acumen and innovative thinking. The theme of this year's exhibition was "Science for Sustainable Future," focusing on solutions to contemporary environmental challenges.</p>
      
      <p class="mb-4">Our school was represented by a team of six students from classes 9 and 11, who presented three projects in different categories. The highlight was the project on "Solar-Powered Water Purification System" developed by Rahul Sharma and Priya Patel from Class 11, which won the first prize in the Innovation category.</p>
      
      <p class="mb-4">Their project featured a cost-effective water purification system powered entirely by solar energy, designed to address water scarcity issues in rural areas. The judges were particularly impressed by the practical application and the detailed research behind the project.</p>
      
      <p class="mb-4">Other notable projects from our school included "Biodegradable Plastic Alternatives" by Aman Gupta and Neha Singh, and "Smart Agriculture Monitoring System" by Vikram Verma and Anjali Mishra, both of which received honorable mentions.</p>
      
      <p class="mb-4">A total of 15 schools participated in the exhibition, making the competition fierce and the achievement even more significant. Our school's success is attributed to the guidance of our dedicated science teachers, especially Mr. Rajesh Kumar and Mrs. Sunita Gupta, who mentored the students throughout their project development.</p>
      
      <p>The exhibition not only provided a platform for students to showcase their talents but also fostered a spirit of scientific inquiry and innovation. The experience has motivated our students to pursue further research in their respective areas of interest.</p>
    `
  }
];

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
