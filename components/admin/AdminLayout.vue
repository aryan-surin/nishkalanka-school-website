<template>
  <div v-if="isLoading" class="min-h-screen flex items-center justify-center">
    <div class="text-center">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
      <p class="mt-4 text-gray-600">Authenticating...</p>
    </div>
  </div>

  <div v-else-if="!isAdmin" class="min-h-screen flex items-center justify-center p-4">
    <div class="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-primary">Admin Access Required</h1>
        <p class="mt-2 text-gray-600">You don't have permission to access this area.</p>
      </div>
      
      <div class="space-y-4">
        <p class="text-gray-700">
          This area is restricted to authorized administrators only. Please sign in with an admin account.
        </p>

        <div v-if="authError" class="bg-red-100 text-red-700 p-3 rounded-md">
          {{ authError }}
        </div>
        
        <button 
          @click="loginWithGoogle"
          class="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md 
                shadow-sm bg-white text-gray-700 hover:bg-gray-50 transition"
          :disabled="isAuthenticating"
        >
          <span v-if="isAuthenticating" class="flex items-center">
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Signing in...
          </span>
          <span v-else class="flex items-center">
            <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" fill="#4285F4"/>
            </svg>
            Sign in with Google
          </span>
        </button>

        <div class="text-center mt-4">
          <NuxtLink to="/" class="text-primary hover:underline">
            Return to Homepage
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="min-h-screen bg-gray-50">
    <!-- Admin header -->
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-primary">Admin Dashboard</h1>
        <div class="flex items-center space-x-4">
          <span class="text-gray-600">{{ user?.email }}</span>
          <button 
            @click="handleLogout" 
            class="px-3 py-1 border border-gray-300 rounded text-gray-700 hover:bg-gray-100 text-sm"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>

    <!-- Main content area -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <slot></slot>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useAuth } from '~/composables/useAuth';
import { useSupabase } from '~/composables/useSupabase';

// Define allowed admin emails
const ADMIN_EMAILS = ['school.nishka@gmail.com', 'aryansurin21@gmail.com'];

// Auth setup
const { 
  user, 
  loading: authLoading, 
  loginWithGoogle: signInWithGoogle, 
  error: authErrorMsg, 
  logout,
  ensureSessionPersistence
} = useAuth();

// State
const isLoading = ref(true);
const isAuthenticating = ref(false);
const authError = ref('');

// Computed property to check if user is admin
const isAdmin = computed(() => {
  return user.value && user.value.email && ADMIN_EMAILS.includes(user.value.email);
});

// Login with Google
const loginWithGoogle = async () => {
  try {
    isAuthenticating.value = true;
    authError.value = '';
    await signInWithGoogle();
  } catch (error) {
    console.error('Google login error:', error);
    authError.value = 'Failed to sign in with Google. Please try again.';
  } finally {
    isAuthenticating.value = false;
  }
};

// Handle logout
const handleLogout = async () => {
  try {
    await logout();
  } catch (error) {
    console.error('Error logging out:', error);
  }
};

// Initialize session persistence
onMounted(async () => {
  try {
    await ensureSessionPersistence();
  } catch (error) {
    console.error('Error initializing admin layout:', error);
    isLoading.value = false; // Stop loading on error
  }
});

// Watch for the authentication process to complete to hide the main loader
watch(authLoading, (newAuthLoading) => {
  if (!newAuthLoading) {
    // Use a short timeout to prevent layout flashing and allow UI to settle
    setTimeout(() => {
      isLoading.value = false;
    }, 300);
  }
});
</script>
