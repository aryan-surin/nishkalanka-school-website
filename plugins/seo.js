export default defineNuxtPlugin((nuxtApp) => {
  // Set default meta for all pages
  const setDefaultMeta = (route) => {
    // Base URL
    const baseUrl = 'https://nishkalankamataenglish.school'; // Updated with actual domain
    const currentPath = route.path;
    const canonicalUrl = baseUrl + (currentPath === '/' ? '' : currentPath);
    
    // Set canonical URL
    useHead({
      link: [
        { rel: 'canonical', href: canonicalUrl }
      ]
    });
  };

  // Hook to run on every route change
  nuxtApp.hook('page:start', () => {
    setDefaultMeta(useRoute());
  });
});
