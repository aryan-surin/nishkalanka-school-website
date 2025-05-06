<template>
  <div>
    <!-- Header Section -->
    <div class="bg-primary py-16 mb-8 relative">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <h1 class="text-4xl font-bold text-white text-center">Admission Application</h1>
        <p class="text-xl text-white text-center mt-4">
          Class XI Admissions for the Academic Year 2025-2026
        </p>
        <p class="text-lg text-white text-center mt-2">
          Class XI (WBCHSE -H.S. CODE-207182) ARTS & COMMERCE STREAM
        </p>
      </div>
    </div>

    <!-- Form Container Section -->
    <div class="container mx-auto px-4 py-8 mb-12">
      <!-- Auto-save Status -->
      <div v-if="savingStatus" class="max-w-4xl mx-auto mb-4">
        <div :class="['px-4 py-2 rounded-md flex items-center gap-2', savingError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700']">
          <svg v-if="!savingError" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{{ savingStatus }}</span>
        </div>
      </div>
      
      <!-- Authentication Section - Replaced email verification with Google login -->
      <div v-if="!isAuthenticated && !formSubmitted" class="max-w-lg mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
        <h2 class="text-xl font-bold text-primary mb-4">Sign in to Continue</h2>
        <p class="text-gray-600 mb-6">
          Please sign in with your Google account to start or continue your application. 
          This helps us secure your information and provides a seamless experience.
        </p>
        
        <div v-if="authError" class="bg-red-100 text-red-700 p-3 rounded-md mb-4">
          {{ authError }}
        </div>

      <!-- <div v-if="!userEmail && !formSubmitted" class="max-w-lg mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
        <h2 class="text-xl font-bold text-primary mb-4">Start Your Application</h2>
        <p class="text-gray-600 mb-4">
          Please enter your email address to begin the application process or continue your saved application.
        </p>
        
        <div class="mb-4">
          <label for="email" class="block text-gray-700 font-medium mb-2">Email Address*</label>
          <input 
            type="email" 
            id="email"
            v-model="emailInput"
            @keyup.enter="verifyEmail"
            class="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-primary"
            :class="{'border-red-500': emailError}"
            placeholder="your.email@example.com"
          />
          <p v-if="emailError" class="text-red-500 text-sm mt-1">{{ emailError }}</p>
        </div>
        
        <button 
          @click="verifyEmail" 
          class="w-full px-4 py-2 bg-primary text-white font-medium rounded-md hover:bg-primary/90 transition"
          :disabled="isVerifying"
        >
          <span v-if="isVerifying" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Checking...
          </span>
          <span v-else>Continue</span>
        </button>
      </div> -->
        
        <button 
          @click="loginWithGoogle"
          class="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md 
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
            <!-- Google icon -->
            <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" fill="#4285F4"/>
            </svg>
            Sign in with Google
          </span>
        </button>
        
        <p class="text-xs text-gray-500 mt-4 text-center">
          Your information is protected according to our <a href="/privacy" class="text-primary hover:underline">privacy policy</a>.
        </p>
      </div>
      
      <!-- Form Container - Now checks for authentication -->
      <div v-if="isAuthenticated && !formSubmitted">
        <!-- User Profile Section -->
        <div class="max-w-4xl mx-auto mb-6">
          <user-profile :user="user.value" @logout="handleLogout" />
        </div>
        
        <form-container 
          ref="formContainer"
          :email="userEmail"
          :draft-data="draftData"
          @form-updated="handleFormUpdate"
          @saving-status="updateSavingStatus"
        />
      </div>
      
      <!-- Success Message -->
      <div v-if="formSubmitted" class="max-w-lg mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8 text-center">
        <div class="flex justify-center mb-6">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        
        <h2 class="text-2xl font-bold text-primary mb-4">Application Submitted Successfully!</h2>
        <p class="text-gray-700 mb-6">
          Thank you for applying to Nishkalanka Mata English School. We have received your application and will contact you soon with further instructions.
        </p>
        <p class="text-gray-700 mb-6">
          Your reference number: <span class="font-bold">#{{ referenceNumber }}</span>
        </p>
        
        <NuxtLink to="/" class="px-6 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition">
          Return to Home
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue';
import FormContainer from '~/components/admission/FormContainer.vue';
import UserProfile from '~/components/admission/UserProfile.vue';
import { useAuth } from '~/composables/useAuth';
import { useSupabase } from '~/composables/useSupabase';
import { useRoute } from 'vue-router';

// Set page metadata
useHead({
  title: 'Class XI Admissions - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Apply online for admission to Class XI (Arts & Commerce) at Nishkalanka Mata English School for the 2025-26 academic year' }
  ]
});

// Import supabase client
const { supabase } = useSupabase();

// Auth setup - Rename the imported function to signInWithGoogle to avoid the conflict
const { user, loading: authLoading, loginWithGoogle: signInWithGoogle, error: authErrorMsg, logout, logCurrentUser, ensureSessionPersistence } = useAuth();

// State management
const emailInput = ref('');
const emailError = ref('');
const isVerifying = ref(false);

const isAuthenticated = ref(false);
const isAuthenticating = ref(false);
const authError = ref('');
const userEmail = ref('');
const savingStatus = ref('');
const savingError = ref(false);
const formSubmitted = ref(false);
const referenceNumber = ref('');
const draftData = ref(null);
const formContainer = ref(null);
const isCheckingStatus = ref(false); // New state to track status check

// Save timeout
let saveTimeout = null;

// Login with Google - Now using the renamed imported function
const loginWithGoogle = async () => {
  try {
    isAuthenticating.value = true;
    authError.value = '';
    await signInWithGoogle(); // Call the renamed function from useAuth
  } catch (error) {
    console.error('Google login error:', error);
    authError.value = 'Failed to sign in with Google. Please try again.';
  } finally {
    isAuthenticating.value = false;
  }
};

// Handle user logout
const handleLogout = async () => {
  try {
    await logout();
    // Clear local state on logout
    isAuthenticated.value = false;
    userEmail.value = '';
    draftData.value = null;
  } catch (error) {
    console.error('Error logging out:', error);
  }
};

// Check application status when authenticated
const checkApplicationStatus = async () => {
  if (!userEmail.value) {
    console.error('Cannot check application status: No user email available');
    return;
  }
  
  try {
    console.log('CHECKING APPLICATION STATUS FOR:', userEmail.value);
    savingStatus.value = 'Checking your application status...';
    
    // Check for draft ID in URL params - with proper error handling
    let draftId = null;
    try {
      const route = useRoute();
      if (route && route.query) {
        draftId = route.query.draft;
      }
    } catch (routeError) {
      console.warn('Unable to access route information:', routeError);
      // Continue without draft ID
    }
    
    // If we have a specific draft ID, try to load it first
    if (draftId) {
      console.log('Draft ID found in URL:', draftId);
      try {
        const response = await $fetch('/api/application-draft', {
          method: 'POST',
          body: {
            email: userEmail.value,
            action: 'load',
            draftId: draftId
          }
        });
        
        console.log('Draft load response:', response);
        
        // Handle success response
        if (response.success && response.data && !response.data.is_submitted) {
          console.log('Loaded specific draft by ID');
          // Make sure form_data is properly extracted and stored
          const formDataContent = response.data.form_data || {};
          console.log('Extracted form data:', formDataContent);
          
          // Store the whole draft object including metadata like ID
          draftData.value = response.data;
          savingStatus.value = 'Draft loaded successfully';
          setTimeout(() => { savingStatus.value = ''; }, 3000);
          return;
        } 
        // Handle submitted application
        else if (response.data?.is_submitted) {
          console.log('Found submitted application - cannot edit');
          savingStatus.value = 'Your application has already been submitted';
          return;
        }
        // Handle no draft found
        else if (!response.data) {
          console.warn('No draft found with ID:', draftId);
          // Continue to general status check
        }
      } catch (err) {
        console.error('Error loading draft by ID (API):', err);
        // Don't set error status yet, try general check first
      }
    }
    
    // If no draft ID in URL or draft not found, check general status
    console.log('Checking general application status for:', userEmail.value);
    try {
      const statusResponse = await $fetch('/api/check-admission', {
        method: 'POST',
        body: { email: userEmail.value }
      });
      
      console.log('Application status response:', statusResponse);
      
      // Check if response has the expected structure
      if (!statusResponse || typeof statusResponse !== 'object') {
        throw new Error('Invalid response from check-admission API');
      }
      
      const { status, message } = statusResponse;
      
      if (status === 'draft') {
        // Load draft data
        console.log('Loading draft data for:', userEmail.value);
        try {
          const draftResponse = await $fetch('/api/application-draft', {
            method: 'POST',
            body: {
              email: userEmail.value,
              action: 'load'
            }
          });
          
          console.log('Draft load response:', draftResponse);
          
          if (draftResponse.success && draftResponse.data) {
            // Make sure we store the whole draft object
            draftData.value = draftResponse.data;
            console.log('Draft data loaded successfully, form_data content:', draftResponse.data.form_data);
          } else {
            console.warn('Draft status reported but no data returned:', draftResponse.message || 'Unknown issue');
          }
        } catch (draftErr) {
          console.error('Error loading draft data:', draftErr);
          throw new Error('Failed to load draft data');
        }
      } else if (status === 'submitted') {
        savingStatus.value = 'Your application has already been submitted';
        setTimeout(() => { savingStatus.value = ''; }, 5000);
      } else if (status === 'new') {
        // New application
        console.log('No existing application found - starting new');
      } else if (status === 'error') {
        throw new Error(message || 'Unknown error checking application status');
      }
      
      // Clear status if everything worked
      setTimeout(() => { savingStatus.value = ''; }, 1000);
      
    } catch (statusErr) {
      console.error('Error checking application status:', statusErr);
      throw statusErr; // Re-throw to be caught by the outer try/catch
    }
  } catch (error) {
    console.error('Error in checkApplicationStatus:', error);
    
    // Show more details for debugging
    if (error.response) {
      console.error('API response error:', error.response?._data || error.response);
    }
    
    savingStatus.value = 'Error checking your application status';
    savingError.value = true;
    setTimeout(() => { 
      savingStatus.value = ''; 
      savingError.value = false;
    }, 5000);
  }
};

// Handle form updates for autosave
const handleFormUpdate = (formData) => {
  // Clear any existing timeout
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }
  
  // Set a new timeout to save after 1 second of inactivity
  saveTimeout = setTimeout(async () => {
    try {
      savingStatus.value = 'Saving your progress...';
      savingError.value = false;
      
      // Save draft to Supabase
      await $fetch('/api/application-draft', {
        method: 'POST',
        body: {
          email: userEmail.value,
          action: 'save',
          formData
        }
      });
      
      // Update status message
      savingStatus.value = 'Progress saved';
      setTimeout(() => { savingStatus.value = ''; }, 3000);
      
    } catch (error) {
      console.error('Error saving form:', error);
      savingStatus.value = 'Failed to save progress';
      savingError.value = true;
    }
  }, 1000);
};

// Update saving status based on child component events
const updateSavingStatus = (message, isError = false) => {
  savingStatus.value = message;
  savingError.value = isError;
  
  if (!isError) {
    setTimeout(() => { savingStatus.value = ''; }, 3000);
  }
};

// Watch for authentication state changes
watch(user, (newUser) => {
  console.log('User value changed:', newUser?.email || 'No user');
  
  if (newUser) {
    isAuthenticated.value = true;
    userEmail.value = newUser.email;
    
    // Check application status when user is authenticated
    checkApplicationStatus();
  } else {
    isAuthenticated.value = false;
    userEmail.value = '';
    draftData.value = null;
  }
}, { immediate: true }); // Add immediate: true to check initial value right away

// Better initialization on page load with retry mechanism
let authCheckAttempts = 0;
const MAX_AUTH_CHECKS = 3;

const ensureUserAndCheckStatus = async (retries = 3) => {
  console.log('Attempting to get user and check status, retries left:', retries);
  
  // Prevent redirect loop by counting auth check attempts
  authCheckAttempts++;
  if (authCheckAttempts > MAX_AUTH_CHECKS) {
    console.warn('Exceeded maximum auth check attempts, preventing possible redirect loop');
    return false;
  }
  
  // If we already have user in the reactive state, use it
  if (user.value) {
    console.log('USER FOUND IN STORE:', user.value.email);
    isAuthenticated.value = true;
    userEmail.value = user.value.email;
    logCurrentUser(); // Log user details
    await checkApplicationStatus();
    return true;
  }
  
  // No user in state, try to ensure session persistence
  try {
    // This is the key part - check if we have a valid session
    const hasSession = await ensureSessionPersistence();
    
    if (hasSession) {
      console.log('Valid session found, user should be authenticated');
      isAuthenticated.value = true;
      userEmail.value = user.value.email;
      await checkApplicationStatus();
      return true;
    }
    
    // If we're not at the login section of the page and have tried multiple times,
    // we should avoid redirecting again
    if (document.querySelector('.user-info') && authCheckAttempts > 1) {
      console.log('User appears to be in authenticated section but session check failed');
      return false;
    }
    
    // No valid session found, user needs to authenticate
    console.log('No authenticated user found');
    isAuthenticated.value = false;
    return false;
  } catch (error) {
    console.error('Error checking user:', error);
    
    // If we have retries left, wait and try again
    if (retries > 0) {
      console.log(`Retrying in 1 second... (${retries} retries left)`);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return ensureUserAndCheckStatus(retries - 1);
    }
    
    return false;
  }
};

onMounted(async () => {
  console.log('FORM PAGE MOUNTED');
  
  // Check for URL parameters that might indicate we came from authentication
  const route = useRoute();
  if (route.query.auth === 'success') {
    console.log('Auth success parameter detected in URL');
  }
  
  // Reset auth check attempts
  authCheckAttempts = 0;
  
  // Start the process
  ensureUserAndCheckStatus();
  
  // Listen for recovered user events from useAuth composable
  window.addEventListener('auth:user:recovered', (event) => {
    console.log('Received recovered user event with email:', event.detail.email);
    // Use the recovered email to auto-fill and continue
    if (event.detail.email && !userEmail.value) {
      emailInput.value = event.detail.email;
      // Auto-verify the email to continue with the form
      verifyEmail();
    }
  });
  
  // Listen for draft found events
  window.addEventListener('auth:draft:found', (event) => {
    console.log('Received draft found event:', event.detail);
    if (event.detail.draftId && event.detail.email) {
      // Set user email and load the draft
      userEmail.value = event.detail.email;
      checkApplicationStatus();
    }
  });
  
  // Clean up event listeners
  return () => {
    window.removeEventListener('auth:user:recovered', () => {});
    window.removeEventListener('auth:draft:found', () => {});
  };
});

const verifyEmail = async () => {
  // Clear previous errors
  emailError.value = '';
  
  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value || !emailRegex.test(emailInput.value)) {
    emailError.value = 'Please enter a valid email address';
    return;
  }
  
  try {
    isVerifying.value = true;
    
    // Check application status in Supabase
    const { status, message } = await $fetch('/api/check-admission', {
      method: 'POST',
      body: { email: emailInput.value }
    });
    
    if (status === 'submitted') {
      // Application already submitted
      emailError.value = message || 'An application with this email already exists';
      isVerifying.value = false;
      return;
    }
    
    // If there's an existing draft, load it
    if (status === 'draft') {
      try {
        const { success, data, message: draftMessage } = await $fetch('/api/application-draft', {
          method: 'POST',
          body: {
            email: emailInput.value,
            action: 'load'
          }
        });
        
        if (success && data) {
          draftData.value = data;
          savingStatus.value = 'Existing application found - resuming from your last saved point';
          setTimeout(() => { savingStatus.value = ''; }, 5000);
        } else {
          console.warn('Draft status reported but no data found:', draftMessage);
          draftData.value = null;
        }
      } catch (draftError) {
        console.error('Error loading draft:', draftError);
        // Continue without draft data
        draftData.value = null;
      }
    } else {
      // New application
      draftData.value = null;
      savingStatus.value = 'Starting new application';
      setTimeout(() => { savingStatus.value = ''; }, 3000);
    }
    
    // Set user email and continue
    userEmail.value = emailInput.value;
    
  } catch (error) {
    console.error('Error verifying email:', error);
    emailError.value = 'An error occurred while checking your email. Please try again.';
  } finally {
    isVerifying.value = false;
  }
};
</script>

<style scoped>
/* Add any page-specific styles here */
</style>
