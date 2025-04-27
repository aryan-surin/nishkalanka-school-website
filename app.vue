<script setup>
useHead({
  title: 'Nishkalanka Mata English School - Quality Education Since 1968',
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'description', content: 'Nishkalanka Mata English School offers quality education in Bagdogra, focusing on holistic development, academic excellence, and values-based learning since 1968.' },
    { name: 'format-detection', content: 'telephone=no' },
    { name: 'robots', content: 'index, follow' },
    { name: 'google-site-verification', content: 'your-verification-code' }, // Replace with your Google verification code
    
    // Open Graph / Facebook
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://nishkalankamataenglish.school/' },
    { property: 'og:title', content: 'Nishkalanka Mata English School - Quality Education Since 1968' },
    { property: 'og:description', content: 'Nishkalanka Mata English School offers quality education in Bagdogra, focusing on holistic development, academic excellence, and values-based learning since 1968.' },
    { property: 'og:image', content: '/images/nshk_logo.png' },
    
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:url', content: 'https://nishkalankamataenglish.school/' },
    { name: 'twitter:title', content: 'Nishkalanka Mata English School - Quality Education Since 1968' },
    { name: 'twitter:description', content: 'Nishkalanka Mata English School offers quality education in Bagdogra, focusing on holistic development, academic excellence, and values-based learning since 1968.' },
    { name: 'twitter:image', content: '/images/nshk_logo.png' },
    
    // Keywords
    { name: 'keywords', content: 'Nishkalanka Mata English School, school in Bagdogra, best school, quality education, primary education, secondary education, Bagdogra school, CBSE school' }
  ],
  link: [
    { rel: 'icon', type: 'image/png', href: '/images/nshk_logo.png' },
    { rel: 'canonical', href: 'https://nishkalankamataenglish.school/' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})
</script>

<template>
  <div class="font-sans antialiased text-gray-800">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout> 
  </div>
</template>