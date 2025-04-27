<template>
  <div v-if="enabled" ref="jsonLdContainer"></div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

const props = defineProps({
  enabled: {
    type: Boolean,
    default: true
  }
});

const jsonLdContainer = ref(null);

// Create the JSON-LD data with minimal formatting
const generateStructuredData = () => {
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
  
  // Return a properly formatted JSON string with no spaces
  return JSON.stringify(data);
};

// Insert the script element directly into the DOM
const insertStructuredData = () => {
  if (!jsonLdContainer.value || !props.enabled) return;
  
  // Clear previous content
  jsonLdContainer.value.innerHTML = '';
  
  // Create script element directly
  const script = document.createElement('script');
  script.setAttribute('type', 'application/ld+json');
  script.textContent = generateStructuredData();
  
  // Add to DOM
  jsonLdContainer.value.appendChild(script);
};

// Insert on mount
onMounted(() => {
  insertStructuredData();
});

// Update if enabled state changes
watch(() => props.enabled, insertStructuredData);
</script>
