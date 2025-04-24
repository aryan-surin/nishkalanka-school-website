<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden">
    <img :src="image" :alt="imageAlt" class="w-full h-48 object-cover" />
    <div class="p-6">
      <div class="text-accent font-semibold mb-2">{{ date }}</div>
      <h3 class="font-bold text-xl text-primary mb-3">{{ title }}</h3>
      <p class="text-gray-600 mb-4 line-clamp-3">
        {{ content }}
      </p>
      <NuxtLink 
        :to="`/news/${id}`" 
        class="text-primary font-bold hover:underline inline-flex items-center"
      >
        {{ linkText }}
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
defineProps({
  id: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  imageAlt: {
    type: String,
    default: 'News image'
  },
  date: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  link: {
    type: String,
    default: '#'
  },
  linkText: {
    type: String,
    default: 'Read More'
  },
  images: {
    type: Array,
    default: () => []
  },
  fullContent: {
    type: String,
    default: ''
  }
})
</script>
