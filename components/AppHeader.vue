<template>
    <header class="bg-primary text-secondary shadow-md transition-all duration-300 sticky top-0 z-50" 
            :class="{'py-1': isScrolled, 'py-3': !isScrolled}">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between">
          <!-- Logo and School Name -->
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary font-bold transition-all duration-300"
                 :class="{'w-10 h-10': isScrolled}">
              NM
            </div>
            <div>
              <h1 class="text-xl font-bold transition-all duration-300" :class="{'text-lg': isScrolled}">Nishkalanka Mata English School</h1>
              <p class="text-sm opacity-80 transition-all duration-300" :class="{'text-xs': isScrolled}">Quality Education Since 2005</p>
            </div>
          </div>
  
          <!-- Desktop Navigation -->
          <nav class="hidden md:block">
            <ul class="flex space-x-6">
              <li><NuxtLink to="/" class="hover:text-accent transition">Home</NuxtLink></li>
              <li><NuxtLink to="/about" class="hover:text-accent transition">About</NuxtLink></li>
              <li><NuxtLink to="/academics" class="hover:text-accent transition">Academics</NuxtLink></li>
              <li><NuxtLink to="/admissions" class="hover:text-accent transition">Admissions</NuxtLink></li>
              <li><NuxtLink to="/contact" class="hover:text-accent transition">Contact</NuxtLink></li>
            </ul>
          </nav>
  
          <!-- Mobile Menu Button -->
          <button class="md:hidden text-2xl" @click="isMobileMenuOpen = !isMobileMenuOpen">
            ☰
          </button>
        </div>
  
        <!-- Mobile Menu -->
        <div v-if="isMobileMenuOpen" class="md:hidden mt-4 pb-2">
          <ul class="space-y-2">
            <li><NuxtLink to="/" class="block hover:text-accent transition">Home</NuxtLink></li>
            <li><NuxtLink to="/about" class="block hover:text-accent transition">About</NuxtLink></li>
            <li><NuxtLink to="/academics" class="block hover:text-accent transition">Academics</NuxtLink></li>
            <li><NuxtLink to="/admissions" class="block hover:text-accent transition">Admissions</NuxtLink></li>
            <li><NuxtLink to="/contact" class="block hover:text-accent transition">Contact</NuxtLink></li>
          </ul>
        </div>
      </div>
    </header>
  </template>
  
  <script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  
  const isMobileMenuOpen = ref(false)
  const isScrolled = ref(false)
  
  // Handle scroll event to determine if header should be minimized
  const handleScroll = () => {
    if (window.scrollY > 50) {
      isScrolled.value = true
    } else {
      isScrolled.value = false
    }
  }
  
  // Add scroll event listener when component is mounted
  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
  })
  
  // Remove event listener when component is unmounted
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
  })
  </script>