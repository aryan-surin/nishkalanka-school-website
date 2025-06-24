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

    <!-- Admin Panel Link - Only shown for admin users -->
    <div v-if="isAdmin" class="mt-4">
      <a 
        href="/admin" 
        class="text-sm text-primary hover:underline flex items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Admin Dashboard
      </a>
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

// Array of admin email addresses
const ADMIN_EMAILS = ['school.nishka@gmail.com', 'aryansurin21@gmail.com'];

// Check if user is an admin
const isAdmin = computed(() => {
  return props.user && props.user.email && ADMIN_EMAILS.includes(props.user.email);
});

// Compute user's name from metadata or use email as fallback
const userName = computed(() => {
  if (props.user && props.user.user_metadata) {
    return props.user.user_metadata.full_name || 
           props.user.user_metadata.name || 
           props.user.email?.split('@')[0] || 
           'User';
  }
  return props.user?.email?.split('@')[0] || 'User';
});

// Compute user's initials for avatar placeholder
const userInitials = computed(() => {
  if (userName.value) {
    const names = userName.value.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    } else if (names.length === 1 && names[0].length > 0) {
      return names[0][0].toUpperCase();
    }
  }
  return 'U';
});
</script>
