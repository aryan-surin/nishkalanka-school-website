import { ref } from 'vue';

// Create a singleton instance that persists between component uses
const userEmail = ref('');

export function useEmailStore() {
  // Set email in store and localStorage for persistence
  const setEmail = (email) => {
    if (email) {
      userEmail.value = email;
      try {
        localStorage.setItem('userEmail', email);
      } catch (e) {
        console.error('Failed to store email in localStorage:', e);
      }
    }
  };
  
  // Clear email on logout
  const clearEmail = () => {
    userEmail.value = '';
    try {
      localStorage.removeItem('userEmail');
    } catch (e) {
      console.error('Failed to remove email from localStorage:', e);
    }
  };
  
  // Initialize from localStorage if available
  const initializeEmail = () => {
    try {
      const storedEmail = localStorage.getItem('userEmail');
      if (storedEmail) {
        userEmail.value = storedEmail;
      }
    } catch (e) {
      console.error('Failed to read email from localStorage:', e);
    }
  };
  
  return {
    userEmail,
    setEmail,
    clearEmail,
    initializeEmail
  };
}
