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
      
      <!-- Authentication Section -->
      <div v-if="!isAuthenticated && !formSubmitted" class="max-w-lg mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
        <h2 class="text-xl font-bold text-primary mb-4">Sign in to Continue</h2>
        <p class="text-gray-600 mb-6">
          Please sign in with your Google account to start or continue your application. 
          This helps us secure your information and provides a seamless experience.
        </p>
        
        <div v-if="authError" class="bg-red-100 text-red-700 p-3 rounded-md mb-4">
          {{ authError }}
        </div>
        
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
      
      <!-- Submitted Application View -->
      <div v-if="isAuthenticated && applicationStatus === 'submitted'" class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
        <div class="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
          <div class="flex">
            <div class="flex-shrink-0">
              <svg class="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm text-green-700">
                Your application and payment have been submitted successfully! Our school team will review your application and contact you for further processing. For any queries, please contact us at Phone: 7001042366, 8016540051 or Email: school.nishka@gmail.com.<br>
                <span class="font-medium">Reference Number: #{{ submittedApplicationData.referenceNumber }}</span>
              </p>
            </div>
          </div>
        </div>
        
        <!-- User Profile Section -->
        <div class="mb-6">
          <user-profile :user="user" @logout="handleLogout" />
        </div>
        
        <!-- Payment Information -->
        <div v-if="submittedApplicationData.payment" class="mb-6">
          <h3 class="font-semibold text-lg text-gray-800 mb-2">Payment Information</h3>
          <div class="bg-gray-50 p-4 rounded-md grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><span class="font-medium">Payment ID:</span> {{ submittedApplicationData.payment.payment_id }}</div>
            <div><span class="font-medium">Amount:</span> ₹{{ submittedApplicationData.payment.amount }}</div>
            <div><span class="font-medium">Status:</span> <span class="text-green-600 font-medium">Paid</span></div>
            <div><span class="font-medium">Date:</span> {{ formatDate(submittedApplicationData.payment.payment_date) }}</div>
          </div>
        </div>
        
        <!-- Application Details -->
        <div class="mb-6">
          <h2 class="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">Your Submitted Application</h2>
          
          <!-- Student Information -->
          <div class="mb-6">
            <h3 class="font-semibold text-lg text-gray-800 mb-2">Student Information</h3>
            <div class="bg-gray-50 p-4 rounded-md grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><span class="font-medium">Name:</span> {{ submittedApplicationData.fullName }}</div>
              <div><span class="font-medium">Date of Birth:</span> {{ submittedApplicationData.dob }}</div>
              <div><span class="font-medium">Gender:</span> {{ submittedApplicationData.gender }}</div>
              <div><span class="font-medium">Category:</span> {{ submittedApplicationData.category }}</div>
              <div><span class="font-medium">Religion:</span> {{ submittedApplicationData.religion }}</div>
              <div><span class="font-medium">Aadhar No:</span> {{ submittedApplicationData.aadharNo }}</div>
            </div>
          </div>
          
          <!-- Document Information -->
          <div class="mb-6">
            <h3 class="font-semibold text-lg text-gray-800 mb-2">Submitted Documents</h3>
            <div class="bg-gray-50 p-4 rounded-md">
              <div v-for="(doc, docType) in submittedApplicationData.documents" :key="docType" class="mb-2">
                <div v-if="doc" class="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span class="font-medium">{{ getDocumentDisplayName(docType) }}:</span>
                  <span class="ml-2">{{ doc.name }}</span>
                  <button 
                    @click="viewDocument(doc)"
                    class="ml-2 text-blue-600 hover:text-blue-800 text-sm"
                    v-if="doc.url"
                  >
                    View
                  </button>
                </div>
              </div>
              <div v-if="!hasSubmittedDocuments" class="text-gray-500">No documents were submitted with this application.</div>
            </div>
          </div>
        </div>
        
        <!-- Actions -->
        <div class="flex flex-wrap justify-center gap-4">
          <button 
            @click="printApplication" 
            class="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Application
          </button>
          
          <button
            @click="goBackToForm(1)"
            class="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Preview & Edit
          </button>
          
          <NuxtLink to="/" class="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700 transition">
            Return to Home
          </NuxtLink>
        </div>
      </div>
      
      <!-- Draft Application Form -->
      <div v-if="isAuthenticated && applicationStatus === 'draft' && !formSubmitted">
        <!-- User Profile Section -->
        <div class="max-w-4xl mx-auto mb-6">
          <user-profile :user="user" @logout="handleLogout" />
        </div>
        
        <form-container 
          ref="formContainer"
          :email="userEmail"
          :draft-data="draftData"
          @form-updated="handleFormUpdate"
          @saving-status="updateSavingStatus"
          @submission-complete="handleSubmissionComplete"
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
      
      <!-- Document Preview Modal -->
      <div v-if="showDocumentPreview" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
          <div class="p-4 border-b flex justify-between items-center">
            <h3 class="font-medium text-lg">Document Preview</h3>
            <button @click="showDocumentPreview = false" class="text-gray-500 hover:text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="p-4 flex-1 overflow-auto">
            <div v-if="previewDocType === 'image'" class="flex justify-center">
              <img :src="previewDocUrl" class="max-h-[70vh] object-contain" />
            </div>
            
            <div v-else-if="previewDocType === 'pdf'" class="flex flex-col items-center h-full">
              <iframe 
                :src="previewDocUrl" 
                class="w-full h-[70vh]" 
                type="application/pdf"
              ></iframe>
            </div>
          </div>
          <div class="p-4 border-t flex justify-end gap-2">
            <button 
              @click="showDocumentPreview = false" 
              class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch, computed, nextTick } from 'vue';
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

// Application status tracking
const applicationStatus = ref('new'); // 'new', 'draft', 'submitted'
const submittedApplicationData = reactive({});
const showDocumentPreview = ref(false);
const previewDocUrl = ref('');
const previewDocType = ref(null);

// --- BEGIN ADDED CODE ---
const DEBUG_FORM_AUTH = process.env.NODE_ENV !== 'production' || true; // Keep true for initial production debugging
const logFormDebug = (...args) => {
  if (DEBUG_FORM_AUTH) {
    console.log('[FORM_AUTH_DEBUG]', ...args);
  }
};
// --- END ADDED CODE ---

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
    applicationStatus.value = 'new'; // Reset application status
    formSubmitted.value = false; // Reset form submitted flag
    logFormDebug('User logged out successfully, client state cleared.');
  } catch (error) {
    console.error('Error logging out:', error);
    logFormDebug('Error during logout:', error.message);
  }
};

const handleUserRecovered = () => {
  logFormDebug('handleUserRecovered called. This function should contain logic to handle user session recovery.');
  // Example: You might want to re-check application status or refresh user-specific data.
  // if (user.value && user.value.email) {
  //   logFormDebug('User session recovered, re-checking application status for:', user.value.email);
  //   checkApplicationStatus();
  // }
};

const handleDraftFound = (event) => {
  logFormDebug('handleDraftFound called with event:', event);
  if (event.detail && event.detail.draftData) {
    logFormDebug('Draft data found in event:', event.detail.draftData);
    draftData.value = event.detail.draftData;
    if (event.detail.email && !userEmail.value) {
      userEmail.value = event.detail.email;
    }
    applicationStatus.value = 'draft';
    if (event.detail.draftData.form_data?.documents) {
      logFormDebug('Document data found in draft event:', event.detail.draftData.form_data.documents);
    }
  }
};

// Check if the application has any submitted documents
const hasSubmittedDocuments = computed(() => {
  if (!submittedApplicationData.documents) return false;
  return Object.values(submittedApplicationData.documents).some(doc => !!doc);
});

// Helper function to get display name for document types
const getDocumentDisplayName = (docType) => {
  const displayNames = {
    markSheet: 'Mark Sheet',
    admitCard: 'Admit Card',
    registrationCert: 'Registration Certificate',
    incomeCert: 'Income Certificate',
    casteCert: 'Caste Certificate',
    aadharCard: 'Aadhar Card',
    bankPassbook: 'Bank Passbook',
    photo: 'Passport Photo'
  };
  
  return displayNames[docType] || docType;
};

// Document preview functionality
const viewDocument = (doc) => {
  if (!doc || !doc.url) {
    alert('Document preview not available');
    return;
  }
  
  previewDocUrl.value = doc.url;
  
  // Determine document type based on extension
  if (doc.url.toLowerCase().endsWith('.pdf')) {
    previewDocType.value = 'pdf';
  } else if (doc.url.toLowerCase().match(/\.(jpe?g|png|gif)$/i)) {
    previewDocType.value = 'image';
  } else {
    previewDocType.value = 'pdf'; // Default to PDF viewer
  }
  
  showDocumentPreview.value = true;
};

// Print submitted application
const printApplication = () => {
  const printWindow = window.open('', '_blank');
  
  if (!printWindow) {
    alert('Please allow pop-ups to print your application');
    return;
  }
  
  const data = submittedApplicationData;
  
  // Format document list for printing
  const documentsList = data.documents ? 
    Object.entries(data.documents)
      .filter(([_, doc]) => doc)
      .map(([type, doc]) => `<div><b>${getDocumentDisplayName(type)}:</b> ${doc.name}</div>`)
      .join('') : 
    '<div>No documents submitted</div>';
  
  const printContent = `
    <html>
    <head>
      <title>Application - ${data.fullName}</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; padding: 20px; }
        h1 { color: #1a56db; text-align: center; }
        .section { margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #eee; }
        .section-title { font-size: 18px; font-weight: bold; color: #1a56db; margin-bottom: 10px; }
        .field { margin-bottom: 8px; }
        .ref { text-align: center; font-weight: bold; margin: 20px 0; }
      </style>
    </head>
    <body>
      <h1>Application Form</h1>
      <p class="ref">Reference Number: #${data.referenceNumber || 'N/A'}</p>
      
      <div class="section">
        <div class="section-title">Student Information</div>
        <div class="field"><b>Name:</b> ${data.fullName || 'Not provided'}</div>
        <div class="field"><b>Date of Birth:</b> ${data.dob || 'Not provided'}</div>
        <div class="field"><b>Gender:</b> ${data.gender || 'Not provided'}</div>
        <div class="field"><b>Category:</b> ${data.category || 'Not provided'}</div>
        <div class="field"><b>Religion:</b> ${data.religion || 'Not provided'}</div>
        <div class="field"><b>Aadhar Number:</b> ${data.aadharNo || 'Not provided'}</div>
        <div class="field"><b>Mobile:</b> ${data.studentMobile || 'Not provided'}</div>
      </div>
      
      <div class="section">
        <div class="section-title">Parent Information</div>
        <div class="field"><b>Father's Name:</b> ${data.fatherName || 'Not provided'}</div>
        <div class="field"><b>Father's Occupation:</b> ${data.fatherOccupation || 'Not provided'}</div>
        <div class="field"><b>Mother's Name:</b> ${data.motherName || 'Not provided'}</div>
        <div class="field"><b>Mother's Occupation:</b> ${data.motherOccupation || 'Not provided'}</div>
        <div class="field"><b>Annual Income:</b> ${data.annualIncome || 'Not provided'}</div>
        <div class="field"><b>Parent Mobile:</b> ${data.parentMobile || 'Not provided'}</div>
        <div class="field"><b>Address:</b> ${data.address || 'Not provided'}</div>
      </div>
      
      <div class="section">
        <div class="section-title">Documents Submitted</div>
        ${documentsList}
      </div>
    </body>
    </html>
  `;
  
  printWindow.document.write(printContent);
  printWindow.document.close();
  
  // Wait for content to load then print
  setTimeout(() => {
    printWindow.print();
  }, 500);
};

// Enhanced check for application status
const checkApplicationStatus = async (emailToCheck) => {
  try {
    isCheckingStatus.value = true;
    
    console.log('Checking application status for email:', userEmail.value);
    
    const response = await $fetch('/api/check-admission', {
      method: 'POST',
      body: { email: userEmail.value }
    });
    
    console.log('Application status response:', response);
    
    if (response.status === 'submitted') {
      // Application is already submitted, load the submitted data
      applicationStatus.value = 'submitted';
      
      try {
        // Use our updated view-application endpoint with the correct table name
        const result = await $fetch('/api/view-application', {
          method: 'POST',
          body: { email: userEmail.value }
        });
        
        if (result.success && result.data) {
          // Populate the submitted application data
          Object.assign(submittedApplicationData, result.data.form_data);
          
          // Add reference number to the data
          submittedApplicationData.referenceNumber = result.data.reference_number || 'N/A';
          
          // Add payment info if available
          if (result.data.payment) {
            submittedApplicationData.payment = result.data.payment;
          }
          
          console.log('Loaded submitted application data:', submittedApplicationData);
        } else {
          console.error('Failed to load application data:', result.message || 'Unknown error');
        }
      } catch (dataError) {
        console.error('Error fetching application data:', dataError);
      }
    } 
    else if (response.status === 'draft') {
      // Get draft data from the API
      applicationStatus.value = 'draft';
      
      const { data } = await $fetch('/api/application-draft', {
        method: 'POST',
        body: {
          email: userEmail.value,
          action: 'load'
        }
      });
      
      console.log('Retrieved draft data:', data);
      
      if (data && data.form_data) {
        // Debug document data specifically
        console.log('Document data in draft:', data.form_data.documents || 'No documents found');
        
        // Store draft data for the form
        draftData.value = data;
      }
    } 
    else {
      // New application
      applicationStatus.value = 'draft';
      draftData.value = null;
    }
  } catch (error) {
    console.error('Error checking application status:', error);
  } finally {
    isCheckingStatus.value = false;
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

// Handle form submission complete
const handleSubmissionComplete = (data) => {
  formSubmitted.value = true;
  referenceNumber.value = data.referenceNumber;
  applicationStatus.value = 'submitted';
  
  // For immediate viewing without reloading
  // Store basic info in submittedApplicationData
  Object.assign(submittedApplicationData, formData);
  submittedApplicationData.referenceNumber = referenceNumber.value;
};

// Debug helper for checking draft document data
const debugDraft = () => {
  if (!draftData.value) {
    console.warn('No draft data available');
    return;
  }
  
  const formData = draftData.value.form_data || draftData.value;
  if (formData.documents) {
    console.log('DRAFT DOCUMENT DATA:', formData.documents);
    Object.keys(formData.documents).forEach(docType => {
      if (formData.documents[docType]) {
        console.log(`Document ${docType}:`, {
          name: formData.documents[docType].name,
          url: formData.documents[docType].url,
          storagePath: formData.documents[docType].storagePath,
          type: formData.documents[docType].type
        });
      }
    });
  } else {
    console.warn('No documents in draft');
  }
};

// Call this when needed, e.g., after loading draft
watch(() => draftData.value, () => {
  if (draftData.value) {
    console.log("Draft data loaded, checking documents:");
    debugDraft();
  }
}, { deep: true, immediate: true });

// Watch for authentication state changes
watch(user, (newUser, oldUser) => {
  logFormDebug('Auth watcher triggered. New user state:', newUser ? newUser.email : 'No user', 'Old user state:', oldUser ? oldUser.email : 'No user');

  if (newUser && newUser.email) {
    logFormDebug('User authenticated with email:', newUser.email);
    // Sync userEmail.value if it's different or not set, to keep local form state consistent.
    if (userEmail.value !== newUser.email) {
        logFormDebug(`Syncing userEmail.value from '${userEmail.value}' to '${newUser.email}'`);
        userEmail.value = newUser.email;
    }
    isAuthenticated.value = true;
    
    // Call checkApplicationStatus with the now confirmed newUser.email
    // This ensures that if the user state changes to a valid user with an email,
    // we re-check their application status.
    checkApplicationStatus(newUser.email);

  } else if (newUser && !newUser.email) {
    // User object exists but email is missing. This is an intermediate or unexpected state.
    logFormDebug('User object is present, but email is missing. Auth state might be resolving. Holding off on status check.');
    // Avoid action that might lead to errors, like calling checkApplicationStatus without email.
    // isAuthenticated might remain true if it was set, or false if not. Depends on desired UX for this state.
  } else if (!newUser && oldUser) {
    // User transitioned from a valid state (oldUser existed) to null (newUser is null). This is a logout.
    logFormDebug('User logged out or session expired. Resetting authentication and application state.');
    isAuthenticated.value = false;
    userEmail.value = ''; // Clear the email associated with the form/session
    applicationStatus.value = 'new'; // Reset application status to default for a new/guest user
    draftData.value = null; // Clear any loaded draft data
  } else if (!newUser && !oldUser) {
    // This case typically occurs when the watcher runs with immediate: true and user is initially null.
    logFormDebug('Auth watcher: User is null (initial state or already null). No state change triggered by watcher here.');
    // No action needed here; onMounted and other logic will handle initial setup.
    // Importantly, do not clear userEmail.value here, as onMounted might populate it from localStorage.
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
  logFormDebug('Admission form.vue mounted. Current user:', user);

  // --- BEGIN MODIFIED/ADDED CODE ---
  // Check for global recovery flags as an immediate check
  if (window.__AUTH_RECOVERY_EMAIL) {
    logFormDebug('Found recovered email from global flag __AUTH_RECOVERY_EMAIL:', window.__AUTH_RECOVERY_EMAIL);
    if (!userEmail.value) {
      userEmail.value = window.__AUTH_RECOVERY_EMAIL;
      isAuthenticated.value = true; // Assume authenticated if email is recovered
      logFormDebug('User email set from global flag, isAuthenticated set to true.');
      await checkApplicationStatus(userEmail.value);
    }
  } else {
    logFormDebug('No global flag __AUTH_RECOVERY_EMAIL found on mount.');
  }

  // Fallback: Manual localStorage check as a backup recovery mechanism
  if (!user.value && !userEmail.value) {
    logFormDebug('User not set from useAuth and no global flag, attempting direct localStorage check.');
    try {
      const storedSession = localStorage.getItem('supabase.auth.token');
      if (storedSession) {
        logFormDebug('Direct check: Found stored session in localStorage.');
        const parsedSession = JSON.parse(storedSession);
        if (parsedSession?.user?.email) {
          logFormDebug('Form directly recovered email from localStorage:', parsedSession.user.email);
          userEmail.value = parsedSession.user.email;
          isAuthenticated.value = true; // Assume authenticated
          // Optionally, update the main user ref in useAuth if possible or needed, though this might be tricky
          // For now, just ensure the form knows about the user.
          await checkApplicationStatus(userEmail.value);
        } else {
          logFormDebug('Direct check: No email in parsed session from localStorage.');
        }
      } else {
        logFormDebug('Direct check: No stored session in localStorage.');
      }
    } catch (e) {
      console.error('[FORM_AUTH_ERROR] Form direct localStorage recovery failed:', e);
    }
  }
  // --- END MODIFIED/ADDED CODE ---

  if (user?.email) {
    logFormDebug('User already authenticated via useAuth, email:', user.email);
    isAuthenticated.value = true;
    userEmail.value = user.email;
    
    // Check application status when user is authenticated
    checkApplicationStatus();
  } else {
    isAuthenticated.value = false;
    userEmail.value = '';
    draftData.value = null;
  }
  
  // Listen for recovered user events from useAuth composable
  window.addEventListener('auth:user:recovered', handleUserRecovered);
  window.addEventListener('auth:draft:found', handleDraftFound);

  // Initial check if coming from auth callback
  const route = useRoute();
  if (route && route.query && route.query.auth === 'success') {
    console.log('Auth success parameter detected in URL');
  }
});

onUnmounted(() => {
  window.removeEventListener('auth:user:recovered', handleUserRecovered);
  window.removeEventListener('auth:draft:found', handleDraftFound);
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }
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

// Helper function to determine content type from URL
const determineContentType = (url) => {
  if (!url) return 'application/octet-stream';
  
  if (url.toLowerCase().endsWith('.pdf')) {
    return 'application/pdf';
  } else if (url.toLowerCase().match(/\.(jpe?g)$/i)) {
    return 'image/jpeg';
  } else if (url.toLowerCase().endsWith('.png')) {
    return 'image/png';
  }
  
  return 'application/octet-stream';
};

// Updated function to go back to form for editing with document preservation
const goBackToForm = (stepIndex = 1) => {
  // Change application status to draft mode
  applicationStatus.value = 'draft';
  
  // Create a deep copy of the submitted application data
  const formDataCopy = JSON.parse(JSON.stringify(submittedApplicationData));
  
  // Special handling for document references to ensure they're properly preserved
  if (submittedApplicationData.documents) {
    console.log('Preserving document references for form edit mode:', submittedApplicationData.documents);
    
    // Ensure documents object exists in the copy
    if (!formDataCopy.documents) {
      formDataCopy.documents = {};
    }
    
    // Properly copy each document with its metadata intact
    Object.keys(submittedApplicationData.documents).forEach(docType => {
      const doc = submittedApplicationData.documents[docType];
      if (doc) {
        formDataCopy.documents[docType] = {
          ...doc,
          // Ensure these critical fields are present with proper types
          name: doc.name || doc.originalName || 'Document',
          url: doc.url,
          storagePath: doc.storagePath || doc.fileName,
          size: parseInt(doc.size) || 0,
          type: doc.type || determineContentType(doc.url),
          uploadedAt: doc.uploadedAt || new Date().toISOString()
        };
        console.log(`Restored document reference for ${docType}:`, formDataCopy.documents[docType]);
      }
    });
  }
  
  // Populate the draft data from the prepared copy
  draftData.value = {
    form_data: formDataCopy
  };
  
  // Make sure the form initializes with the correct step
  nextTick(() => {
    if (formContainer.value) {
      // If the FormContainer component has the goBackToForm method, use it
      if (typeof formContainer.value.goBackToForm === 'function') {
        formContainer.value.goBackToForm(stepIndex);
      } else {
        // Fall back to accessing step directly if method not available
        console.log('FormContainer.goBackToForm method not found, setting step directly');
        formContainer.value.currentStep = stepIndex;
      }
    } else {
      console.warn('FormContainer reference not found - cannot navigate to specific step');
    }
  });
  
  // Log the transition for debugging purposes
  console.log(`Transitioning from submitted view back to edit mode, targeting step ${stepIndex}`);
  
  // Scroll to top for better UX
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Add a date formatter function
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  try {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return dateString;
  }
};
</script>

<style scoped>
/* Add any page-specific styles here */
</style>
