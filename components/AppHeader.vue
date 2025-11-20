<template>
    <header class="bg-primary text-secondary shadow-md transition-all duration-300 sticky top-0 z-50" 
            :class="{'py-1': isScrolled, 'py-3': !isScrolled}">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between">
          <!-- Logo and School Name -->
          <NuxtLink to="/" class="flex items-center space-x-4 cursor-pointer">
            <div class="flex items-center justify-center transition-all duration-300 overflow-hidden"
                :class="{'w-12 h-12': isScrolled, 'w-16 h-16': !isScrolled}">
              <img src="/images/nshk_logo.png" alt="Nishkalanka Mata English School Logo" class="w-full h-full object-contain" />
            </div>
            <div>
              <h1 class="text-xl font-bold transition-all duration-300 text-accent" :class="{'text-lg': isScrolled}">Nishkalanka Mata English School</h1>
              <p class="text-sm opacity-80 transition-all duration-300" :class="{'text-xs': isScrolled}">Quality Education Since 1968</p>
            </div>
          </NuxtLink>
  
          <!-- Desktop Navigation -->
          <nav class="hidden md:block">
            <ul class="flex space-x-6 items-center">
              <li><NuxtLink to="/" class="hover:text-accent transition" :class="{'text-accent font-bold': isActiveRoute('/')}">Home</NuxtLink></li>
              <li class="relative group">
                <NuxtLink class="hover:text-accent transition flex items-center" :class="{'text-accent font-bold': isAboutRoute()}">
                  About
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </NuxtLink>
                <!-- About Dropdown Menu -->
                <div class="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white transform scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-200 origin-top-left z-50">
                  <div class="py-1 rounded-md bg-white ring-1 ring-black ring-opacity-5">
                    <NuxtLink to="/about/principals-message" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/about/principals-message')}">
                      Principal's Message
                    </NuxtLink>
                    <NuxtLink to="/about/school-overview" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/about/school-overview')}">
                      School Overview
                    </NuxtLink>
                    <NuxtLink to="/about/mission-vision" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/about/mission-vision')}">
                      Mission & Vision
                    </NuxtLink>
                    <NuxtLink to="/about/infrastructure" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/about/infrastructure')}">
                      Infrastructure
                    </NuxtLink>
                    <NuxtLink to="/about/faq" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/about/faq')}">
                      FAQ
                    </NuxtLink>
                    <NuxtLink :to="{path: '/contact'}" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/contact')}">
                      Contact
                    </NuxtLink>
                  </div>
                </div>
              </li>
              <li class="relative group">
                <NuxtLink to="" class="hover:text-accent transition flex items-center" :class="{'text-accent font-bold': isEventsAnnouncementsRoute()}">
                  Updates
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </NuxtLink>
                <!-- Dropdown Menu -->
                <div class="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white transform scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-200 origin-top-left z-50">
                  <div class="py-1 rounded-md bg-white ring-1 ring-black ring-opacity-5">
                    <NuxtLink to="/news" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/events')}">
                      Events
                    </NuxtLink>
                    <NuxtLink to="/announcements" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/announcements')}">
                      Announcements
                    </NuxtLink>
                  </div>
                </div>
              </li>
              <li class="relative group">
                <NuxtLink to="" class="hover:text-accent transition flex items-center" :class="{'text-accent font-bold': isAchievementsRoute()}">
                  Achievements
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </NuxtLink>
                <!-- Dropdown Menu -->
                <div class="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white transform scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-200 origin-top-left z-50">
                  <div class="py-1 rounded-md bg-white ring-1 ring-black ring-opacity-5">
                    <NuxtLink to="/achievements/toppers" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/achievements/toppers')}">
                      School Toppers
                    </NuxtLink>
                  </div>
                </div>
              </li>
              <li><NuxtLink to="/gallery" class="hover:text-accent transition" :class="{'text-accent font-bold': isGalleryRoute()}">Gallery</NuxtLink></li>
              <li class="relative group">
                <NuxtLink to="" class="hover:text-accent transition flex items-center" :class="{'text-accent font-bold': isAdmissionsRoute()}">
                  Admissions
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </NuxtLink>
                <!-- Admissions Dropdown Menu -->
                <div class="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white transform scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-200 origin-top-left z-50">
                  <div class="py-1 rounded-md bg-white ring-1 ring-black ring-opacity-5">
                    <NuxtLink to="/admissions/apply" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/admissions/apply')}">
                      Apply Now
                    </NuxtLink>
                    <NuxtLink to="/admissions/status" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition" :class="{'bg-primary/10 text-primary font-semibold': isActiveRoute('/admissions/status')}">
                      Check Status
                    </NuxtLink>
                  </div>
                </div>
              </li>
              <li><NuxtLink :to="{path: '/contact'}" class="hover:text-accent transition" :class="{'text-accent font-bold': isActiveRoute('/contact')}">Contact</NuxtLink></li>
              
              <!-- User Menu (Authenticated) -->
              <li v-if="isAuthenticated" class="relative group">
                <button class="hover:text-accent transition flex items-center gap-2">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
                <!-- User Dropdown -->
                <div class="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white transform scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-200 origin-top-right z-50">
                  <div class="py-1 rounded-md bg-white ring-1 ring-black ring-opacity-5">
                    <div class="px-4 py-2 text-sm text-gray-700 border-b border-gray-200">
                      <p class="font-semibold">Signed in as</p>
                      <p class="text-xs truncate">{{ userEmail }}</p>
                    </div>
                    <NuxtLink to="/admissions/apply" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition">
                      My Application
                    </NuxtLink>
                    <NuxtLink to="/admissions/status" class="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition">
                      Check Status
                    </NuxtLink>
                    <button @click="handleSignOut" class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition">
                      Sign Out
                    </button>
                  </div>
                </div>
              </li>
            </ul>
          </nav>
  
          <!-- Mobile Menu Button -->
          <!-- checking in cursor is working or not and pushing to the github-->
          <button class="md:hidden text-2xl" @click="isMobileMenuOpen = !isMobileMenuOpen">
            ☰
          </button>
        </div>
        
        <!-- Mobile Menu -->
        <div v-if="isMobileMenuOpen" class="md:hidden mt-4 pb-2">
          <ul class="space-y-2">
            <li><NuxtLink to="/" class="block hover:text-accent transition" @click="closeMenus">Home</NuxtLink></li>
            <li>
              <div class="block hover:text-accent transition" @click="isAboutPageOpen = !isAboutPageOpen">
                <div class="flex items-center justify-between">
                  <span>About</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor" 
                       :class="{'rotate-180': isAboutPageOpen, 'rotate-0': !isAboutPageOpen}">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <!-- About Mobile dropdown -->
              <div v-if="isAboutPageOpen" class="pl-4 mt-2 space-y-2 border-l-2 border-accent/50 ml-2">
                <NuxtLink to="/about/principals-message" class="block hover:text-accent transition" @click="closeMenus">Principal's Message</NuxtLink>
                <NuxtLink to="/about/school-overview" class="block hover:text-accent transition" @click="closeMenus">School Overview</NuxtLink>
                <NuxtLink to="/about/mission-vision" class="block hover:text-accent transition" @click="closeMenus">Mission & Vision</NuxtLink>
                <NuxtLink to="/about/infrastructure" class="block hover:text-accent transition" @click="closeMenus">Infrastructure</NuxtLink>
                <NuxtLink to="/about/faq" class="block hover:text-accent transition" @click="closeMenus">FAQ</NuxtLink>
                <NuxtLink :to="{path: '/contact'}" class="block hover:text-accent transition" @click="closeMenus">Contact</NuxtLink>
              </div>
            </li>
            <li>
              <div class="block hover:text-accent transition" @click="isEventsAnnouncementsPageOpen = !isEventsAnnouncementsPageOpen">
                <div class="flex items-center justify-between">
                  <span>Events & Announcements</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor" 
                       :class="{'rotate-180': isEventsAnnouncementsPageOpen, 'rotate-0': !isEventsAnnouncementsPageOpen}">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <!-- Mobile dropdown -->
              <div v-if="isEventsAnnouncementsPageOpen" class="pl-4 mt-2 space-y-2 border-l-2 border-accent/50 ml-2">
                <NuxtLink to="/events" class="block hover:text-accent transition" @click="closeMenus">Events</NuxtLink>
                <NuxtLink to="/announcements" class="block hover:text-accent transition" @click="closeMenus">Announcements</NuxtLink>
              </div>
            </li>
            <li>
              <div class="block hover:text-accent transition" @click="isAchievementsPageOpen = !isAchievementsPageOpen">
                <div class="flex items-center justify-between">
                  <span>Achievements</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor" 
                       :class="{'rotate-180': isAchievementsPageOpen, 'rotate-0': !isAchievementsPageOpen}">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <!-- Mobile dropdown -->
              <div v-if="isAchievementsPageOpen" class="pl-4 mt-2 space-y-2 border-l-2 border-accent/50 ml-2">
                <NuxtLink to="/achievements/toppers" class="block hover:text-accent transition" @click="closeMenus">School Toppers</NuxtLink>
              </div>
            </li>
            <li><NuxtLink to="/gallery" class="block hover:text-accent transition" @click="closeMenus">Gallery</NuxtLink></li>
            <li>
              <div class="block hover:text-accent transition" @click="isAdmissionsPageOpen = !isAdmissionsPageOpen">
                <div class="flex items-center justify-between">
                  <span>Admissions</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor" 
                       :class="{'rotate-180': isAdmissionsPageOpen, 'rotate-0': !isAdmissionsPageOpen}">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <!-- Mobile dropdown -->
              <div v-if="isAdmissionsPageOpen" class="pl-4 mt-2 space-y-2 border-l-2 border-accent/50 ml-2">
                <NuxtLink to="/admissions/apply" class="block hover:text-accent transition" @click="closeMenus">Apply Now</NuxtLink>
                <NuxtLink to="/admissions/status" class="block hover:text-accent transition" @click="closeMenus">Check Status</NuxtLink>
              </div>
            </li>
            <li><NuxtLink :to="{path: '/contact'}" class="block hover:text-accent transition" @click="closeMenus">Contact</NuxtLink></li>
            
            <!-- Mobile User Menu (if authenticated) -->
            <li v-if="isAuthenticated" class="border-t border-accent/30 mt-4 pt-4">
              <div class="px-2 py-2 bg-accent/10 rounded-md mb-2">
                <p class="text-sm font-semibold">Signed in as</p>
                <p class="text-xs truncate">{{ userEmail }}</p>
              </div>
              <NuxtLink to="/admissions/apply" class="block hover:text-accent transition py-2" @click="closeMenus">My Application</NuxtLink>
              <NuxtLink to="/admissions/status" class="block hover:text-accent transition py-2" @click="closeMenus">Check Status</NuxtLink>
              <button @click="handleSignOut" class="w-full text-left text-red-600 hover:text-red-700 transition py-2">
                Sign Out
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  </template>
  
  <script setup>
    import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
    import { useRoute } from 'vue-router'
    import { useAuth } from '~/composables/useAuth'

    const route = useRoute()
    const { user, isAuthenticated, userEmail, signOut, initAuth } = useAuth()
    const isMobileMenuOpen = ref(false)
    const isScrolled = ref(false)
    const isAboutPageOpen = ref(false) // Added for about mobile dropdown
    const isEventsAnnouncementsPageOpen = ref(false) // New ref for Events & Announcements dropdown
    const isAchievementsPageOpen = ref(false) // New ref for Achievements dropdown
    const isAdmissionsPageOpen = ref(false) // New ref for Admissions dropdown

    // Function to close all mobile menus
    const closeMenus = () => {
      isMobileMenuOpen.value = false
      isAboutPageOpen.value = false
      isEventsAnnouncementsPageOpen.value = false // Add the new dropdown to closeMenus
      isAchievementsPageOpen.value = false // Add achievements dropdown to closeMenus
      isAdmissionsPageOpen.value = false // Add admissions dropdown to closeMenus
    }

    // Handle sign out
    const handleSignOut = async () => {
      if (confirm('Are you sure you want to sign out?')) {
        await signOut()
        closeMenus()
      }
    }

    // Function to check if current route matches given path
    const isActiveRoute = (path) => {
      return route.path === path
    }

    // Function to check if current route is an events or announcements page
    const isEventsAnnouncementsRoute = () => {
      return route.path.startsWith('/events') || route.path.startsWith('/announcements')
    }

    // Function to check if current route is an about page
    const isAboutRoute = () => {
      return route.path.startsWith('/about')
    }

    // Function to check if current route is a gallery page
    const isGalleryRoute = () => {
      return route.path.startsWith('/gallery')
    }

    // Function to check if current route is an achievements page
    const isAchievementsRoute = () => {
      return route.path.startsWith('/achievements')
    }

    // Function to check if current route is an admissions page
    const isAdmissionsRoute = () => {
      return route.path.startsWith('/admissions')
    }

    // Handle scroll event to determine if header should be minimized
    const handleScroll = () => {
      if (window.scrollY > 50) {
        isScrolled.value = true
      } else {
        isScrolled.value = false
      }
    }

    // Add scroll event listener when component is mounted
    onMounted(async () => {
      // Initialize auth state
      await initAuth()
      
      window.addEventListener('scroll', handleScroll)
    })

    // Remove event listener when component is unmounted
    onBeforeUnmount(() => {
      window.removeEventListener('scroll', handleScroll)
    })
    </script>