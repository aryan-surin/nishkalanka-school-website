<template>
  <div class="bg-white rounded-lg shadow p-4">
    <div class="flex items-center space-x-4">
      <!-- User Email Info -->
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-gray-900 truncate">
          Application Email
        </p>
        <p class="text-xs text-gray-500 truncate">{{ storedEmail || userEmail }}</p>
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
import { computed, onMounted } from 'vue';
import { useEmailStore } from '~/composables/useEmailStore';

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['logout']);

// Get globally stored email
const { userEmail: storedEmail, initializeEmail } = useEmailStore();

// Initialize stored email if needed
onMounted(() => {
  initializeEmail();
});

// Simplified - only extract email with fallback to props
const userEmail = computed(() => {
  return props.user?.email || 
         props.user?.user_metadata?.email || 
         props.user?.data?.email || 
         'No email available';
});

// Handle logout
const handleLogout = () => {
  emit('logout');
};
</script>
