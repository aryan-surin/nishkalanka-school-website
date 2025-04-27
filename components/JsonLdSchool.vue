<template>
  <div v-if="enabled">
    <script type="application/ld+json" v-html="jsonLdData"></script>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  enabled: {
    type: Boolean,
    default: true
  }
})

const jsonLdData = computed(() => {
  try {
    const data = {
      "@context": "https://schema.org",
      "@type": "School",
      "name": "Nishkalanka Mata English School",
      "alternateName": "NMES",
      "url": "https://nishkalankamataenglish.school",
      "logo": "https://nishkalankamataenglish.school/images/nshk_logo.png",
      "sameAs": [
        "https://www.facebook.com/nishkalankamataenglishschool", 
        "https://www.instagram.com/nishkalankamataenglishschool",
        "https://twitter.com/nishkalankamata"
      ],
      "description": "Nishkalanka Mata English School offers quality education focusing on holistic development, academic excellence, and values-based learning since 1968.",
      "foundingDate": "1968",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "P829+P7W, GH Hospital Road, near bihar More",
        "addressLocality": "Uttar Bagdogra, Bagdogra",
        "addressRegion": "West Bengal",
        "postalCode": "734014",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "26.7018719",
        "longitude": "88.318212"
      },
      "telephone": "+91 7001042366",
      "email": "school.nishka@gmail.com",
      "openingHours": "Mo-Fr 08:40-14:50",
      "alumni": {
        "@type": "Person",
        "name": "Alumni of Nishkalanka Mata English School"
      },
      "keywords": "Nishkalanka Mata, English school, Bagdogra, quality education"
    };
    
    return JSON.stringify(data);
  } catch (error) {
    console.error('Error generating JSON-LD:', error);
    return '{}'; // Return empty valid JSON in case of error
  }
})
</script>
