<template>
    <footer class="bg-primary text-secondary py-8">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- School Info -->
          <div>
            <div class="flex items-center space-x-3 mb-4">
              <div class="w-16 h-16 flex items-center justify-center overflow-hidden">
                <img src="/images/nshk_logo.png" alt="Nishkalanka Mata English School Logo" class="w-full h-full object-contain" />
              </div>
              <h3 class="text-lg font-bold">Nishkalanka Mata English School</h3>
            </div>
            <p class="mb-4">Providing quality education since 2005.</p>
            <div class="flex space-x-4">
              <a href="#" class="text-accent hover:opacity-80 text-xl"><i class="fab fa-facebook"></i></a>
              <a href="#" class="text-accent hover:opacity-80 text-xl"><i class="fab fa-twitter"></i></a>
              <a href="#" class="text-accent hover:opacity-80 text-xl"><i class="fab fa-instagram"></i></a>
            </div>
          </div>
  
          <!-- Quick Links -->
          <div>
            <h3 class="text-lg font-bold mb-4 border-b border-accent pb-2">Quick Links</h3>
            <ul class="space-y-2">
              <li><NuxtLink to="/" class="hover:text-accent transition">Home</NuxtLink></li>
              <li><NuxtLink to="/about" class="hover:text-accent transition">About Us</NuxtLink></li>
              <li><NuxtLink to="/academics" class="hover:text-accent transition">Academic Calendar</NuxtLink></li>
              <li><NuxtLink to="/gallery" class="hover:text-accent transition">Gallery</NuxtLink></li>
              <li><NuxtLink to="/news" class="hover:text-accent transition">School News</NuxtLink></li>
              <li><NuxtLink to="/contact" class="hover:text-accent transition">Contact Us</NuxtLink></li>
            </ul>
          </div>
  
          <!-- Contact Info -->
          <div>
            <h3 class="text-lg font-bold mb-4 border-b border-accent pb-2">Contact Us</h3>
            <address class="not-italic">
              <p class="mb-2">{{ contactInfo.address.line1 }}</p>
              <p class="mb-2">{{ contactInfo.address.line2 }}</p>
              <p class="mb-2">Phone: {{ getPhonesFormatted() }}</p>
              <p class="mb-2">Email: {{ formatEmailForDisplay() }}</p>
            </address>
          </div>
        </div>
  
        <!-- Copyright -->
        <div class="border-t border-[#2d4a9c] mt-8 pt-6 text-center text-sm">
          <p>&copy; {{ new Date().getFullYear() }} Nishkalanka Mata English School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </template>

<script setup>
// Import the composable
const { contactInfo, formatPhoneForDisplay, formatEmailForDisplay, getPhonesFormatted } = useContactInfo();
</script>