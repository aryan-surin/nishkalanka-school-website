<template>
  <div class="bg-white rounded-lg shadow p-4">
    <div class="flex items-center space-x-4">
      <!-- User Avatar -->
      <div v-if="user?.user_metadata?.avatar_url" class="flex-shrink-0">
        <img 
          :src="user.user_metadata.avatar_url" 
          class="h-10 w-10 rounded-full"
          :alt="user.user_metadata.full_name || 'User avatar'"
        />
      </div>
      <div v-else class="flex-shrink-0 h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
        <span class="text-primary font-semibold text-sm">{{ userInitials }}</span>
      </div>
      
      <!-- User Info -->
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-gray-900 truncate">
          {{ user?.user_metadata?.full_name || user?.email }}
        </p>
        <p class="text-xs text-gray-500 truncate">{{ user?.email }}</p>
      </div>
      
      <!-- Logout Button -->
      <div>
        <button 
          @click="handleLogout" 
          class="text-xs text-gray-500 hover:text-gray-700 flex items-center"
        >
          <span>Sign out</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['logout']);

// Get user initials for avatar fallback
const userInitials = computed(() => {
  if (props.user?.user_metadata?.full_name) {
    return props.user.user_metadata.full_name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }
  
  if (props.user?.email) {
    return props.user.email[0].toUpperCase();
  }
  
  return 'U';
});

// Handle logout
const handleLogout = () => {
  emit('logout');
};
</script>
