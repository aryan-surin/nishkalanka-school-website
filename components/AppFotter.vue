<template>
    <footer class="bg-[#1E3A8A] text-[#F1F5F9] py-8">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- School Info -->
          <div>
            <div class="flex items-center space-x-3 mb-4">
              <div class="w-10 h-10 bg-[#FACC15] rounded-full flex items-center justify-center text-[#1E3A8A] font-bold">
                NM
              </div>
              <h3 class="text-lg font-bold">Nishkalanka Mata English School</h3>
            </div>
            <p class="mb-4">Providing quality education since 2005.</p>
            <div class="flex space-x-4">
              <a href="#" class="text-[#FACC15] hover:opacity-80 text-xl"><i class="fab fa-facebook"></i></a>
              <a href="#" class="text-[#FACC15] hover:opacity-80 text-xl"><i class="fab fa-twitter"></i></a>
              <a href="#" class="text-[#FACC15] hover:opacity-80 text-xl"><i class="fab fa-instagram"></i></a>
            </div>
          </div>
  
          <!-- Quick Links -->
          <div>
            <h3 class="text-lg font-bold mb-4 border-b border-[#FACC15] pb-2">Quick Links</h3>
            <ul class="space-y-2">
              <li><NuxtLink to="/" class="hover:text-[#FACC15] transition">Home</NuxtLink></li>
              <li><NuxtLink to="/about" class="hover:text-[#FACC15] transition">About Us</NuxtLink></li>
              <li><NuxtLink to="/academics" class="hover:text-[#FACC15] transition">Academic Calendar</NuxtLink></li>
              <li><NuxtLink to="/news" class="hover:text-[#FACC15] transition">School News</NuxtLink></li>
              <li><NuxtLink to="/contact" class="hover:text-[#FACC15] transition">Contact Us</NuxtLink></li>
            </ul>
          </div>
  
          <!-- Contact Info -->
          <div>
            <h3 class="text-lg font-bold mb-4 border-b border-[#FACC15] pb-2">Contact Us</h3>
            <address class="not-italic">
              <p class="mb-2">P829+P7W, GH Hospital Road, near bihar More</p>
              <p class="mb-2">Uttar Bagdogra, Bagdogra, West Bengal 734014</p>
              <p class="mb-2">Phone: 0353 255 0464</p>
              <p class="mb-2">Email: info@nishkalankamata.edu.np</p>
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