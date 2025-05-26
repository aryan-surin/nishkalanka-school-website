// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/tailwindcss",
    "@pinia/nuxt",
  ],
  css: ["~/assets/css/tailwind.css"],
  
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/nshk_logo.png' }
      ]
    }
  },
  
  // Add runtime config for Supabase and Stripe
  runtimeConfig: {
    // Server-side environment variables
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseKey: process.env.SUPABASE_ANON_KEY,
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    supabaseServiceKey: process.env.SUPABASE_SERVICE_KEY,
    stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
    razorpayKeyId: process.env.RAZORPAY_KEY_ID,
    razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET,
    razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET,
    
    // Public keys that are exposed to the client
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseKey: process.env.SUPABASE_ANON_KEY,
      appUrl: process.env.APP_URL || 'http://localhost:3000',
      razorpayKeyId: process.env.RAZORPAY_KEY_ID
    }
  }
})
