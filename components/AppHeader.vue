<template>
    <header class="bg-[#1E3A8A] text-[#F1F5F9] shadow-md">
      <div class="container mx-auto px-4 py-3">
        <div class="flex items-center justify-between">
          <!-- Logo and School Name -->
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-[#FACC15] rounded-full flex items-center justify-center text-[#1E3A8A] font-bold">
              NM
            </div>
            <div>
              <h1 class="text-xl font-bold">Nishkalanka Mata English School</h1>
              <p class="text-sm opacity-80">Quality Education Since 2005</p>
            </div>
          </div>
  
          <!-- Desktop Navigation -->
          <nav class="hidden md:block">
            <ul class="flex space-x-6">
              <li><NuxtLink to="/" class="hover:text-[#FACC15] transition">Home</NuxtLink></li>
              <li><NuxtLink to="/about" class="hover:text-[#FACC15] transition">About</NuxtLink></li>
              <li><NuxtLink to="/academics" class="hover:text-[#FACC15] transition">Academics</NuxtLink></li>
              <li><NuxtLink to="/admissions" class="hover:text-[#FACC15] transition">Admissions</NuxtLink></li>
              <li><NuxtLink to="/contact" class="hover:text-[#FACC15] transition">Contact</NuxtLink></li>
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
            <li><NuxtLink to="/" class="block hover:text-[#FACC15] transition">Home</NuxtLink></li>
            <li><NuxtLink to="/about" class="block hover:text-[#FACC15] transition">About</NuxtLink></li>
            <li><NuxtLink to="/academics" class="block hover:text-[#FACC15] transition">Academics</NuxtLink></li>
            <li><NuxtLink to="/admissions" class="block hover:text-[#FACC15] transition">Admissions</NuxtLink></li>
            <li><NuxtLink to="/contact" class="block hover:text-[#FACC15] transition">Contact</NuxtLink></li>
          </ul>
        </div>
      </div>
    </header>
  </template>
  
  <script setup>
  const isMobileMenuOpen = ref(false)
  </script>