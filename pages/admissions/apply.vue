<template>
  <div class="min-h-screen bg-gray-50 py-8">
    
    <!-- Sign-in prompt for unauthenticated users -->
    <div v-if="!isAuthenticated" class="container mx-auto px-4 max-w-2xl">
      <div class="bg-white rounded-lg shadow-lg p-8 text-center">
        <div class="mb-6">
          <svg class="w-20 h-20 mx-auto text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
          <h1 class="text-3xl font-bold text-gray-800 mb-2">Authentication Required</h1>
          <p class="text-gray-600 mb-6">Please sign in with your Google account to access the admission application form.</p>
        </div>
        
        <div class="space-y-4">
          <button 
            @click="signInWithGoogle"
            class="w-full bg-white hover:bg-gray-50 text-gray-800 font-semibold py-3 px-6 border border-gray-300 rounded-lg shadow-sm transition-all duration-200 flex items-center justify-center gap-3"
          >
            <svg class="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign in with Google
          </button>
          
          <div class="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p class="text-sm text-blue-800">
              <svg class="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
              </svg>
              <strong>Why sign in?</strong> We use Google authentication to securely identify applicants and prevent duplicate submissions. Your email will be used for application updates and communication.
            </p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Loading state while initializing (only shown when authenticated) -->
    <div v-else-if="isAuthenticated && !isReady" class="container mx-auto px-4 max-w-4xl">
      <div class="bg-white rounded-lg shadow-md p-8 text-center">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
        <p class="text-gray-600">Loading application form...</p>
      </div>
    </div>

    <!-- Main content (only shown when authenticated) -->
    <div v-else-if="isAuthenticated && isReady" class="container mx-auto px-4 max-w-4xl">
      
      <!-- APPLICATION STATUS VIEW - Shown when application is submitted/approved/rejected -->
      <div v-if="existingApplication && ['submitted', 'pending', 'approved', 'rejected', 'waitlisted'].includes(existingApplication.status)">
        
        <!-- Header with Sign Out -->
        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-primary mb-2">Your Application Status</h1>
              <p class="text-gray-600">Academic Year 2026</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-500">Signed in as</p>
              <p class="font-semibold text-gray-800">{{ userEmail }}</p>
              <button @click="handleSignOut" class="text-sm text-red-600 hover:underline mt-1">
                Sign Out
              </button>
            </div>
          </div>
        </div>

        <!-- Status Details Display -->
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
          
          <!-- Status Banner -->
          <div 
            class="px-8 py-6"
            :class="getStatusColor(existingApplication.status)"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-semibold opacity-90 mb-1">Application Status</p>
                <p class="text-2xl font-bold">{{ getStatusText(existingApplication.status) }}</p>
                <p v-if="['submitted', 'pending'].includes(existingApplication.status)" class="text-sm mt-2 opacity-80">
                  Your application is being reviewed. You will be notified once a decision is made.
                </p>
              </div>
              <div class="text-5xl">
                {{ getStatusIcon(existingApplication.status) }}
              </div>
            </div>
          </div>

          <!-- Application Info -->
          <div class="p-8">
            <div class="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <p class="text-sm text-gray-600 mb-1">Form Number</p>
                <p class="text-lg font-bold text-gray-800">{{ existingApplication.form_number }}</p>
              </div>

              <div>
                <p class="text-sm text-gray-600 mb-1">Applied On</p>
                <p class="text-lg font-semibold text-gray-800">{{ formatDate(existingApplication.created_at) }}</p>
              </div>

              <div>
                <p class="text-sm text-gray-600 mb-1">Student Name</p>
                <p class="text-lg font-semibold text-gray-800">{{ existingApplication.student_name }}</p>
              </div>

              <div>
                <p class="text-sm text-gray-600 mb-1">Class Applied For</p>
                <p class="text-lg font-semibold text-gray-800">{{ existingApplication.admission_for_class }}</p>
              </div>

              <div>
                <p class="text-sm text-gray-600 mb-1">Father's Name</p>
                <p class="text-lg font-semibold text-gray-800">{{ existingApplication.father_name }}</p>
              </div>

              <div>
                <p class="text-sm text-gray-600 mb-1">Mobile Number</p>
                <p class="text-lg font-semibold text-gray-800">{{ existingApplication.mobile_number }}</p>
              </div>
            </div>

            <!-- Status Timeline -->
            <div v-if="existingApplication.status !== 'draft'" class="border-t pt-6">
              <h3 class="text-lg font-bold text-gray-800 mb-4">Application Timeline</h3>
              
              <div class="space-y-4">
                <div class="flex items-start gap-4">
                  <div class="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-gray-800">Application Submitted</p>
                    <p class="text-sm text-gray-600">{{ formatDate(existingApplication.created_at) }}</p>
                  </div>
                </div>

                <div class="flex items-start gap-4" :class="['submitted', 'pending'].includes(existingApplication.status) ? '' : 'opacity-50'">
                  <div class="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                       :class="['submitted', 'pending'].includes(existingApplication.status) ? 'bg-yellow-100' : 'bg-gray-100'">
                    <svg v-if="['submitted', 'pending'].includes(existingApplication.status)" class="w-5 h-5 text-yellow-600 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                    </svg>
                    <svg v-else class="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-gray-800">Under Review</p>
                    <p class="text-sm text-gray-600">
                      {{ ['submitted', 'pending'].includes(existingApplication.status) ? 'Currently being reviewed by admissions team' : formatDate(existingApplication.updated_at) }}
                    </p>
                  </div>
                </div>

                <div class="flex items-start gap-4" :class="['approved', 'rejected', 'waitlisted'].includes(existingApplication.status) ? '' : 'opacity-50'">
                  <div class="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                       :class="['approved', 'rejected', 'waitlisted'].includes(existingApplication.status) ? 'bg-green-100' : 'bg-gray-100'">
                    <svg class="w-5 h-5" :class="['approved', 'rejected', 'waitlisted'].includes(existingApplication.status) ? 'text-green-600' : 'text-gray-400'" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-gray-800">Final Decision</p>
                    <p class="text-sm text-gray-600">
                      {{ ['approved', 'rejected', 'waitlisted'].includes(existingApplication.status) ? formatDate(existingApplication.updated_at) : 'Awaiting decision' }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Admin Comments -->
            <div v-if="existingApplication.admin_comments" class="border-t mt-6 pt-6">
              <h3 class="text-lg font-bold text-gray-800 mb-2">Comments from School</h3>
              <div class="bg-gray-50 rounded-lg p-4">
                <p class="text-gray-700">{{ existingApplication.admin_comments }}</p>
              </div>
            </div>

            <!-- Status-Specific Notices -->
            <div v-if="existingApplication.status === 'rejected'" class="border-t mt-6 pt-6">
              <div class="bg-red-50 border-l-4 border-red-400 p-4 rounded">
                <div class="flex items-start">
                  <svg class="h-6 w-6 text-red-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                  </svg>
                  <div>
                    <p class="text-sm font-semibold text-red-800">Application Rejected</p>
                    <p class="text-sm text-red-700 mt-1">
                      Unfortunately, your application has been rejected. This decision is final and cannot be appealed. 
                      You may contact the school office for more information.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="existingApplication.status === 'approved'" class="border-t mt-6 pt-6">
              <div class="bg-green-50 border-l-4 border-green-400 p-4 rounded">
                <div class="flex items-start">
                  <svg class="h-6 w-6 text-green-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  <div>
                    <p class="text-sm font-semibold text-green-800">Congratulations! Application Approved</p>
                    <p class="text-sm text-green-700 mt-1">
                      Your application has been approved. Please contact the school office to complete the admission process and submit original documents.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="existingApplication.status === 'waitlisted'" class="border-t mt-6 pt-6">
              <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                <div class="flex items-start">
                  <svg class="h-6 w-6 text-blue-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                  </svg>
                  <div>
                    <p class="text-sm font-semibold text-blue-800">Application Waitlisted</p>
                    <p class="text-sm text-blue-700 mt-1">
                      Your application has been placed on the waitlist. You will be notified if a seat becomes available. Please keep checking your status regularly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t">
              <NuxtLink
                to="/"
                class="flex-1 text-center px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold transition"
              >
                Return to Home
              </NuxtLink>
              
              <button
                @click="printDetails"
                class="flex-1 px-6 py-3 bg-primary hover:bg-blue-700 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
                </svg>
                Print Details
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- APPLICATION FORM VIEW - Shown when no application or draft exists -->
      <div v-else>
        <!-- Header -->
        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-primary mb-2">Admission Application Form</h1>
              <p class="text-gray-600">Academic Year 2026 - Class Nursery to IX</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-500">Signed in as</p>
              <p class="font-semibold text-gray-800">{{ userEmail }}</p>
              <button @click="handleSignOut" class="text-sm text-red-600 hover:underline mt-1">
                Sign Out
              </button>
            </div>
          </div>

        <!-- Auto-save indicator -->
        <div v-if="lastSaved" class="mt-4 text-sm text-gray-500">
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            Last saved: {{ formatTime(lastSaved) }}
          </span>
        </div>
      </div>

      <!-- Progress Steps -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-6">
        <div class="flex items-center justify-between">
          <div 
            v-for="(step, index) in steps" 
            :key="index"
            class="flex-1"
          >
            <div class="flex items-center">
              <!-- Step circle -->
              <div 
                class="flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors"
                :class="[
                  currentStep > index ? 'bg-green-500 border-green-500 text-white' : 
                  currentStep === index ? 'bg-primary border-primary text-white' : 
                  'bg-gray-200 border-gray-300 text-gray-500'
                ]"
              >
                <svg v-if="currentStep > index" class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span v-else class="font-semibold">{{ index + 1 }}</span>
              </div>

              <!-- Connector line -->
              <div 
                v-if="index < steps.length - 1"
                class="flex-1 h-1 mx-2"
                :class="currentStep > index ? 'bg-green-500' : 'bg-gray-200'"
              ></div>
            </div>
            
            <!-- Step label -->
            <div class="mt-2">
              <p 
                class="text-sm font-medium"
                :class="currentStep === index ? 'text-primary' : 'text-gray-500'"
              >
                {{ step.title }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Form Steps -->
      <form @submit.prevent="handleNext">
        <div class="bg-white rounded-lg shadow-md p-8">
          
          <!-- Step 1: Student Details -->
          <div v-if="currentStep === 0">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Student Details</h2>
            
            <!-- Class Selection -->
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">
                Admission for Class <span class="text-red-500">*</span>
              </label>
              <select 
                v-model="formData.admission_for_class"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="">Select Class</option>
                <option v-for="cls in classOptions" :key="cls" :value="cls">{{ cls }}</option>
              </select>
            </div>

            <!-- Student Name -->
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">
                Student's Name (in Block Letters) <span class="text-red-500">*</span>
              </label>
              <input 
                v-model="formData.student_name"
                type="text"
                required
                placeholder="JOHN DOE"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary uppercase"
              />
            </div>

            <!-- Date of Birth -->
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">
                Date of Birth (with proof) <span class="text-red-500">*</span>
              </label>
              <input 
                v-model="formData.date_of_birth"
                type="date"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              />
              <p class="text-sm text-gray-500 mt-1">
                Minimum age for Nursery: 2 Years & 6 Months
              </p>
            </div>

            <!-- Place of Birth -->
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">
                Place of Birth
              </label>
              <input 
                v-model="formData.place_of_birth"
                type="text"
                placeholder="Kolkata, West Bengal"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          <!-- Step 2: Parent Details -->
          <div v-if="currentStep === 1">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Parent/Guardian Details</h2>
            
            <!-- Father's Details -->
            <div class="mb-8">
              <h3 class="text-xl font-semibold text-gray-700 mb-4">Father's Details</h3>
              
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-gray-700 font-semibold mb-2">
                    Father's Name <span class="text-red-500">*</span>
                  </label>
                  <input 
                    v-model="formData.father_name"
                    type="text"
                    required
                    placeholder="RAJESH KUMAR"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary uppercase"
                  />
                </div>

                <div>
                  <label class="block text-gray-700 font-semibold mb-2">
                    Religion
                  </label>
                  <select 
                    v-model="formData.father_religion"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Select Religion</option>
                    <option v-for="religion in religionOptions" :key="religion" :value="religion">
                      {{ religion }}
                    </option>
                  </select>
                </div>

                <div>
                  <label class="block text-gray-700 font-semibold mb-2">
                    Occupation
                  </label>
                  <input 
                    v-model="formData.father_occupation"
                    type="text"
                    placeholder="Engineer, Business, etc."
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label class="block text-gray-700 font-semibold mb-2">
                    Nationality
                  </label>
                  <input 
                    v-model="formData.father_nationality"
                    type="text"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <!-- Mother's Details -->
            <div>
              <h3 class="text-xl font-semibold text-gray-700 mb-4">Mother's Details</h3>
              
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-gray-700 font-semibold mb-2">
                    Mother's Name <span class="text-red-500">*</span>
                  </label>
                  <input 
                    v-model="formData.mother_name"
                    type="text"
                    required
                    placeholder="PRIYA SHARMA"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary uppercase"
                  />
                </div>

                <div>
                  <label class="block text-gray-700 font-semibold mb-2">
                    Religion
                  </label>
                  <select 
                    v-model="formData.mother_religion"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Select Religion</option>
                    <option v-for="religion in religionOptions" :key="religion" :value="religion">
                      {{ religion }}
                    </option>
                  </select>
                </div>

                <div>
                  <label class="block text-gray-700 font-semibold mb-2">
                    Occupation
                  </label>
                  <input 
                    v-model="formData.mother_occupation"
                    type="text"
                    placeholder="Teacher, Homemaker, etc."
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label class="block text-gray-700 font-semibold mb-2">
                    Nationality
                  </label>
                  <input 
                    v-model="formData.mother_nationality"
                    type="text"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Step 3: Address & Contact -->
          <div v-if="currentStep === 2">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Address & Contact Information</h2>
            
            <!-- Local Guardian Name -->
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">
                Name of Local Guardian
              </label>
              <input 
                v-model="formData.local_guardian"
                type="text"
                placeholder="Uncle/Aunt Name (if applicable)"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary uppercase"
              />
            </div>

            <!-- Current Address -->
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">
                Current Address <span class="text-red-500">*</span>
              </label>
              <textarea 
                v-model="formData.current_address"
                required
                rows="3"
                placeholder="123 Park Street, Kolkata - 700016"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              ></textarea>
            </div>

            <!-- Last School Attended -->
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">
                Last School Attended
              </label>
              <input 
                v-model="formData.last_school_attended"
                type="text"
                placeholder="XYZ School (Not required for Nursery)"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>

            <!-- Permanent Address -->
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">
                Permanent Address of Parents/Guardian <span class="text-red-500">*</span>
              </label>
              <textarea 
                v-model="formData.permanent_address"
                required
                rows="3"
                placeholder="456 Main Road, Delhi - 110001"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              ></textarea>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <!-- Caste -->
              <div>
                <label class="block text-gray-700 font-semibold mb-2">
                  Caste <span class="text-red-500">*</span>
                </label>
                <select 
                  v-model="formData.caste"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                >
                  <option value="">Select Caste</option>
                  <option v-for="caste in casteOptions" :key="caste" :value="caste">
                    {{ caste }}
                  </option>
                </select>
              </div>

              <!-- Mobile Number -->
              <div>
                <label class="block text-gray-700 font-semibold mb-2">
                  Mobile Number <span class="text-red-500">*</span>
                </label>
                <input 
                  v-model="formData.mobile_number"
                  type="tel"
                  required
                  pattern="[6-9][0-9]{9}"
                  placeholder="9876543210"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                />
                <p class="text-sm text-gray-500 mt-1">10-digit mobile number</p>
              </div>
            </div>
          </div>

          <!-- Step 4: Document Upload -->
          <div v-if="currentStep === 3">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Document Upload</h2>
            
            <p class="text-gray-600 mb-6">
              Please upload the following documents. Maximum file size: 2 MB for PDFs, 500 KB for photos.
            </p>

            <!-- Document Upload Components -->
            <div class="space-y-6">
              <!-- Birth Certificate -->
              <DocumentUploader
                label="Birth Certificate"
                document-type="birth_certificate"
                :required="true"
                accept="image/jpeg,image/jpg,image/png,application/pdf"
                :max-size="2"
                v-model="uploadedDocuments.birth_certificate"
                @update:modelValue="handleDocumentUpload('birth_certificate', $event)"
              />

              <!-- Passport Photo -->
              <DocumentUploader
                label="Passport Size Photo"
                document-type="passport_photo"
                :required="true"
                accept="image/jpeg,image/jpg,image/png"
                :max-size="0.5"
                v-model="uploadedDocuments.passport_photo"
                @update:modelValue="handleDocumentUpload('passport_photo', $event)"
              />

              <!-- Transfer Certificate (conditional) -->
              <DocumentUploader
                v-if="formData.admission_for_class !== 'Nursery' && formData.admission_for_class !== 'LKG'"
                label="Transfer Certificate (TC)"
                document-type="transfer_certificate"
                :required="false"
                accept="image/jpeg,image/jpg,image/png,application/pdf"
                :max-size="2"
                v-model="uploadedDocuments.transfer_certificate"
                @update:modelValue="handleDocumentUpload('transfer_certificate', $event)"
              />

              <!-- Previous Marksheet (conditional) -->
              <DocumentUploader
                v-if="formData.admission_for_class !== 'Nursery' && formData.admission_for_class !== 'LKG'"
                label="Previous Year Marksheet"
                document-type="previous_marksheet"
                :required="false"
                accept="image/jpeg,image/jpg,image/png,application/pdf"
                :max-size="2"
                v-model="uploadedDocuments.previous_marksheet"
                @update:modelValue="handleDocumentUpload('previous_marksheet', $event)"
              />
            </div>

            <!-- Signatures Section -->
            <div class="mt-8 pt-8 border-t-2 border-gray-200">
              <h3 class="text-xl font-bold text-gray-800 mb-6">Signatures</h3>
              
              <div class="grid md:grid-cols-2 gap-6">
                <!-- Parent Signature -->
                <DocumentUploader
                  label="Parent's Signature (Upload Image)"
                  document-type="parent_signature"
                  :required="true"
                  accept="image/jpeg,image/jpg,image/png"
                  :max-size="0.5"
                  v-model="uploadedSignatures.parent_signature"
                  @update:modelValue="handleSignatureUpload('parent_signature', $event)"
                />

                <!-- Student Signature (if applicable) -->
                <DocumentUploader
                  v-if="shouldShowStudentSignature"
                  label="Student's Signature (Upload Image)"
                  document-type="student_signature"
                  :required="false"
                  accept="image/jpeg,image/jpg,image/png"
                  :max-size="0.5"
                  v-model="uploadedSignatures.student_signature"
                  @update:modelValue="handleSignatureUpload('student_signature', $event)"
                />
              </div>
            </div>

            <div class="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4">
              <div class="flex">
                <svg class="h-5 w-5 text-blue-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                </svg>
                <div>
                  <p class="text-sm font-semibold text-blue-800">Important Instructions</p>
                  <ul class="text-sm text-blue-700 mt-1 list-disc list-inside space-y-1">
                    <li>All documents should be clear and readable</li>
                    <li>Accepted formats: JPG, PNG, PDF</li>
                    <li>Keep your original documents ready for verification</li>
                    <li>Signatures should be done by the respective person only</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 5: Payment -->
          <div v-if="currentStep === 4">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Application Fee Payment</h2>
            
            <div class="space-y-6">
              <!-- Payment Info Card -->
              <div class="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-primary rounded-lg p-6">
                <div class="flex items-start gap-4">
                  <div class="flex-shrink-0">
                    <svg class="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                  </div>
                  <div class="flex-1">
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Application Fee: ₹300</h3>
                    <p class="text-sm text-gray-600 mb-1">Non-refundable application processing fee</p>
                    <p class="text-xs text-gray-500">This fee is required to process your admission application</p>
                  </div>
                </div>
              </div>

              <!-- Payment Instructions -->
              <div class="bg-white border-2 border-gray-200 rounded-lg p-6">
                <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Payment Instructions
                </h3>
                <ol class="space-y-3 text-sm text-gray-700">
                  <li class="flex items-start gap-3">
                    <span class="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                    <span>Open any UPI payment app (GPay, PhonePe, Paytm, etc.)</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                    <span>Scan the QR code below or use the UPI ID</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                    <span>Enter amount: <strong>₹300</strong></span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
                    <span>Complete the payment</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">5</span>
                    <span>Take a screenshot of the successful payment confirmation</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">6</span>
                    <span>Upload the screenshot below</span>
                  </li>
                </ol>
              </div>

              <!-- QR Code Section -->
              <div class="bg-white border-2 border-gray-200 rounded-lg p-6">
                <h3 class="text-lg font-semibold text-gray-800 mb-4 text-center">Scan QR Code to Pay</h3>
                <div class="flex flex-col items-center justify-center gap-4">
                  <!-- QR Code Image -->
                  <div class="bg-white p-4 rounded-lg border-4 border-primary shadow-lg">
                    <img 
                      src="/images/nishkaQR.jpg" 
                      alt="Payment QR Code" 
                      class="w-64 h-64 object-contain"
                    />
                  </div>
                  
                  <!-- School Details -->
                  <div class="text-center space-y-2">
                    <p class="text-sm font-semibold text-gray-700">Nishkalanka Mata English School</p>
                    <p class="text-xs text-gray-600">Scan using any UPI app</p>
                  </div>
                </div>
              </div>

              <!-- Payment Screenshot Upload -->
              <div class="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6">
                <div class="flex items-start gap-3 mb-4">
                  <svg class="w-6 h-6 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
                  </svg>
                  <div>
                    <p class="font-semibold text-yellow-800 mb-1">Upload Payment Screenshot</p>
                    <p class="text-sm text-yellow-700">After completing the payment, upload the screenshot below. This is required to proceed.</p>
                  </div>
                </div>
                
                <DocumentUploader
                  label="Payment Screenshot"
                  documentType="payment_screenshot"
                  :required="true"
                  accept="image/jpeg,image/png,image/jpg"
                  :maxSize="2"
                  helperText="Upload screenshot of successful payment (JPG, PNG - Max 2MB)"
                  :modelValue="uploadedDocuments.payment_screenshot"
                  @upload-success="(result) => handleDocumentUpload('payment_screenshot', result)"
                  @upload-error="(error) => console.error('Upload error:', error)"
                />
              </div>

              <!-- Important Note -->
              <div class="bg-blue-50 border-l-4 border-blue-400 p-4">
                <div class="flex items-start">
                  <svg class="h-5 w-5 text-blue-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                  </svg>
                  <div>
                    <p class="text-sm font-semibold text-blue-800">Important Information</p>
                    <p class="text-sm text-blue-700 mt-1">
                      • Payment screenshot will be verified by our admission team<br/>
                      • Keep the original payment receipt for your records<br/>
                      • Application fee is non-refundable<br/>
                      • For payment issues, contact: school.nishka@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 6: Review & Submit -->
          <div v-if="currentStep === 5">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Review & Submit</h2>
            
            <div class="space-y-6">
              <!-- Student Details Summary -->
              <div class="bg-gray-50 rounded-lg p-6">
                <h3 class="text-lg font-semibold text-gray-800 mb-4">Student Details</h3>
                <div class="grid md:grid-cols-2 gap-4">
                  <div>
                    <p class="text-sm text-gray-600">Admission for Class</p>
                    <p class="font-semibold">{{ formData.admission_for_class }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Student Name</p>
                    <p class="font-semibold">{{ formData.student_name }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Date of Birth</p>
                    <p class="font-semibold">{{ formatDate(formData.date_of_birth) }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Place of Birth</p>
                    <p class="font-semibold">{{ formData.place_of_birth || '-' }}</p>
                  </div>
                </div>
              </div>

              <!-- Parent Details Summary -->
              <div class="bg-gray-50 rounded-lg p-6">
                <h3 class="text-lg font-semibold text-gray-800 mb-4">Parent Details</h3>
                <div class="grid md:grid-cols-2 gap-4">
                  <div>
                    <p class="text-sm text-gray-600">Father's Name</p>
                    <p class="font-semibold">{{ formData.father_name }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Mother's Name</p>
                    <p class="font-semibold">{{ formData.mother_name }}</p>
                  </div>
                </div>
              </div>

              <!-- Contact Details Summary -->
              <div class="bg-gray-50 rounded-lg p-6">
                <h3 class="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
                <div class="space-y-3">
                  <div>
                    <p class="text-sm text-gray-600">Mobile Number</p>
                    <p class="font-semibold">{{ formData.mobile_number }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Current Address</p>
                    <p class="font-semibold">{{ formData.current_address }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Permanent Address</p>
                    <p class="font-semibold">{{ formData.permanent_address }}</p>
                  </div>
                </div>
              </div>

              <!-- Payment Details Summary -->
              <div class="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Payment Details
                </h3>
                <div class="grid md:grid-cols-2 gap-4">
                  <div>
                    <p class="text-sm text-gray-600">Application Fee</p>
                    <p class="font-semibold text-green-700">₹{{ formData.payment_amount }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Payment Status</p>
                    <p class="font-semibold">
                      <span v-if="uploadedDocuments.payment_screenshot" class="text-green-600 flex items-center gap-1">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                        </svg>
                        Screenshot Uploaded
                      </span>
                      <span v-else class="text-yellow-600">Pending</span>
                    </p>
                  </div>
                </div>
              </div>

              <!-- Terms & Conditions -->
              <div class="bg-blue-50 border-l-4 border-primary p-6">
                <div class="flex items-start">
                  <input 
                    v-model="termsAccepted"
                    type="checkbox" 
                    id="terms"
                    class="mt-1 mr-3 h-5 w-5 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <label for="terms" class="text-sm text-gray-700">
                    <span class="font-semibold">I agree to abide by all the rules and regulations of the school</span> 
                    that are presently in practice and those that may be implemented by the school during the course for its smooth running and for the better formation of my child.
                  </label>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="flex justify-between mt-8 pt-6 border-t">
            <button
              v-if="currentStep > 0"
              type="button"
              @click="handlePrevious"
              class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              ← Previous
            </button>
            <div v-else></div>

            <button
              v-if="currentStep < steps.length - 1"
              type="submit"
              class="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2"
            >
              Next →
            </button>
            <button
              v-else
              type="button"
              @click="handleSubmit"
              :disabled="!termsAccepted || loading"
              class="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <svg v-if="loading" class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Submit Application
            </button>
          </div>
        </div>
      </form>
      </div>
      <!-- End of Application Form View -->

    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useAuth } from '~/composables/useAuth'
import { useAdmissionForm } from '~/composables/useAdmissionForm'
import { useDocumentUpload } from '~/composables/useDocumentUpload'
import DocumentUploader from '~/components/admission/DocumentUploader.vue'

definePageMeta({
  ssr: false  // Disable SSR for client-side authentication handling
})

const router = useRouter()
const { user, isAuthenticated, userEmail, signOut, signInWithGoogle } = useAuth()
const {
  formData,
  applicationId,
  formNumber,
  isReady,
  loading,
  saving,
  lastSaved,
  classOptions,
  religionOptions,
  casteOptions,
  requiredDocuments,
  checkExistingSubmission,
  loadDraft,
  saveDraft,
  submitApplication,
  startAutoSave,
  stopAutoSave
} = useAdmissionForm()

const { documentConfig, loadDocumentsFromPaths } = useDocumentUpload()

// Existing application state (for displaying status)
const existingApplication = ref(null)

// Wizard state
const currentStep = ref(0)
const termsAccepted = ref(false)

// Document upload state
const uploadedDocuments = ref({
  birth_certificate: null,
  passport_photo: null,
  transfer_certificate: null,
  previous_marksheet: null,
  payment_screenshot: null
})

// Signature upload state (treat signatures like documents)
const uploadedSignatures = ref({
  parent_signature: null,
  student_signature: null
})

// Watch uploadedDocuments and sync paths to formData for auto-save
watch(uploadedDocuments, (newDocs) => {
  if (newDocs.birth_certificate?.path) {
    formData.birth_certificate_path = newDocs.birth_certificate.path
  }
  if (newDocs.passport_photo?.path) {
    formData.passport_photo_path = newDocs.passport_photo.path
  }
  if (newDocs.transfer_certificate?.path) {
    formData.transfer_certificate_path = newDocs.transfer_certificate.path
  }
  if (newDocs.previous_marksheet?.path) {
    formData.previous_marksheet_path = newDocs.previous_marksheet.path
  }
}, { deep: true })

// Computed property for student signature visibility
const shouldShowStudentSignature = computed(() => {
  // Add defensive checks to prevent SSR errors
  if (!formData || !formData.admission_for_class) {
    return false
  }
  
  // Show student signature for class 6 and above
  const higherClasses = ['Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X', 'Class XI', 'Class XII']
  return higherClasses.includes(formData.admission_for_class)
})

const steps = [
  { title: 'Student Details', icon: 'user' },
  { title: 'Parent Details', icon: 'users' },
  { title: 'Address & Contact', icon: 'map' },
  { title: 'Documents', icon: 'file' },
  { title: 'Payment', icon: 'credit-card' },
  { title: 'Review & Submit', icon: 'check' }
]

/**
 * Handle document upload - save path immediately to formData and database
 * @param {string} documentType - Type of document (birth_certificate, passport_photo, etc.)
 * @param {Object|null} documentData - Document data with url, path, name, and size, or null if deleted
 */
const handleDocumentUpload = async (documentType, result) => {
  console.log(`📄 Document ${documentType} uploaded:`, result)
  
  if (result?.success && result?.path) {
    // Update formData immediately with path, name, and size
    const pathField = `${documentType}_path`
    const nameField = `${documentType}_name`
    const sizeField = `${documentType}_size`
    
    formData[pathField] = result.path
    formData[nameField] = result.name || null
    formData[sizeField] = result.size || null
    
    // Update uploadedDocuments for UI display
    uploadedDocuments.value[documentType] = {
      url: result.url,
      path: result.path,
      name: result.name || null,
      size: result.size || null
    }
    
    console.log(`✅ Saved ${documentType}:`, { 
      path: result.path, 
      name: result.name, 
      size: result.size 
    })
    
    // Trigger immediate save to database
    await saveDraft()
    console.log(`💾 Database updated with ${documentType} metadata`)
  } else if (result === null) {
    // Document was deleted - clear all fields
    const pathField = `${documentType}_path`
    const nameField = `${documentType}_name`
    const sizeField = `${documentType}_size`
    
    formData[pathField] = null
    formData[nameField] = null
    formData[sizeField] = null
    
    console.log(`🗑️ Cleared ${documentType} metadata`)
    
    // Trigger immediate save to database
    await saveDraft()
    console.log(`💾 Database updated - ${documentType} removed`)
  }
}

/**
 * Handle signature upload - save path, name, size to formData
 * @param {string} signatureType - Type of signature (parent_signature, student_signature)
 * @param {Object|null} signatureData - Signature data with url, path, name, and size, or null if deleted
 */
const handleSignatureUpload = async (signatureType, signatureData) => {
  console.log(`✍️ Signature ${signatureType} uploaded:`, signatureData)
  
  if (signatureData?.path) {
    // Update formData immediately with path, name, and size
    const pathField = `${signatureType}_path`
    const nameField = `${signatureType}_name`
    const sizeField = `${signatureType}_size`
    const urlField = `${signatureType}_url` // Keep URL for backward compatibility
    
    formData[pathField] = signatureData.path
    formData[nameField] = signatureData.name || null
    formData[sizeField] = signatureData.size || null
    formData[urlField] = signatureData.url || null
    
    console.log(`✅ Saved ${signatureType}:`, { 
      path: signatureData.path, 
      name: signatureData.name, 
      size: signatureData.size 
    })
    
    // Trigger immediate save to database
    await saveDraft()
    console.log(`💾 Database updated with ${signatureType} metadata`)
  } else if (signatureData === null) {
    // Signature was deleted - clear all fields
    const pathField = `${signatureType}_path`
    const nameField = `${signatureType}_name`
    const sizeField = `${signatureType}_size`
    const urlField = `${signatureType}_url`
    
    formData[pathField] = null
    formData[nameField] = null
    formData[sizeField] = null
    formData[urlField] = null
    
    console.log(`🗑️ Cleared ${signatureType} metadata`)
    
    // Trigger immediate save to database
    await saveDraft()
    console.log(`💾 Database updated - ${signatureType} removed`)
  }
}

/**
 * Track if form has been initialized to prevent duplicate initialization
 */
const isInitialized = ref(false)

/**
 * Initialize form data for authenticated user
 */
const initializeFormData = async () => {
  // Prevent duplicate initialization
  if (isInitialized.value) {
    console.log('⚠️ Form already initialized, skipping...')
    return
  }

  // Only run if user is authenticated
  if (!isAuthenticated.value || !user.value?.email) {
    console.log('ℹ️ User not authenticated - skipping form initialization')
    return
  }

  console.log('🔄 Initializing form for authenticated user:', user.value.email)
  isInitialized.value = true

  // Check if user already submitted application for this year
  const existingSubmission = await checkExistingSubmission(user.value.email)
  
  if (existingSubmission) {
    console.log('📋 User already submitted application:', existingSubmission.form_number)
    // Store the existing application to display status
    existingApplication.value = existingSubmission
    return
  }

  // Load existing draft if any
  await loadDraft(user.value.email)
  
  // Load uploaded documents with metadata from storage paths
  const documentsToLoad = []
  
  // Build array of documents to load with their metadata
  if (formData.birth_certificate_path) {
    documentsToLoad.push({
      type: 'birth_certificate',
      path: formData.birth_certificate_path,
      name: formData.birth_certificate_name,
      size: formData.birth_certificate_size
    })
  }
  if (formData.passport_photo_path) {
    documentsToLoad.push({
      type: 'passport_photo',
      path: formData.passport_photo_path,
      name: formData.passport_photo_name,
      size: formData.passport_photo_size
    })
  }
  if (formData.transfer_certificate_path) {
    documentsToLoad.push({
      type: 'transfer_certificate',
      path: formData.transfer_certificate_path,
      name: formData.transfer_certificate_name,
      size: formData.transfer_certificate_size
    })
  }
  if (formData.previous_marksheet_path) {
    documentsToLoad.push({
      type: 'previous_marksheet',
      path: formData.previous_marksheet_path,
      name: formData.previous_marksheet_name,
      size: formData.previous_marksheet_size
    })
  }
  if (formData.payment_screenshot_path) {
    documentsToLoad.push({
      type: 'payment_screenshot',
      path: formData.payment_screenshot_path,
      name: formData.payment_screenshot_name,
      size: formData.payment_screenshot_size
    })
  }
  
  if (documentsToLoad.length > 0) {
    console.log('📥 Loading documents from draft...', documentsToLoad)
    
    // Create path object for loadDocumentsFromPaths
    const documentPaths = Object.fromEntries(
      documentsToLoad.map(doc => [doc.type, doc.path])
    )
    
    const loadedDocs = await loadDocumentsFromPaths(documentPaths)
    
    // Merge metadata from database with signed URLs
    documentsToLoad.forEach(doc => {
      if (loadedDocs[doc.type]) {
        uploadedDocuments.value[doc.type] = {
          ...loadedDocs[doc.type],
          name: doc.name || loadedDocs[doc.type].name,
          size: doc.size || loadedDocs[doc.type].size
        }
      }
    })
    
    console.log('✅ Documents loaded with metadata from draft')
  }
  
  // Load signature images from draft
  const signaturesToLoad = []
  
  if (formData.parent_signature_path) {
    signaturesToLoad.push({
      type: 'parent_signature',
      path: formData.parent_signature_path,
      name: formData.parent_signature_name,
      size: formData.parent_signature_size
    })
  }
  if (formData.student_signature_path) {
    signaturesToLoad.push({
      type: 'student_signature',
      path: formData.student_signature_path,
      name: formData.student_signature_name,
      size: formData.student_signature_size
    })
  }
  
  if (signaturesToLoad.length > 0) {
    console.log('📥 Loading signatures from draft...', signaturesToLoad)
    
    // Create path object for loadDocumentsFromPaths (reuse same function for signatures)
    const signaturePaths = Object.fromEntries(
      signaturesToLoad.map(sig => [sig.type, sig.path])
    )
    
    const loadedSigs = await loadDocumentsFromPaths(signaturePaths)
    
    // Merge metadata from database with signed URLs
    signaturesToLoad.forEach(sig => {
      if (loadedSigs[sig.type]) {
        uploadedSignatures.value[sig.type] = {
          ...loadedSigs[sig.type],
          name: sig.name || loadedSigs[sig.type].name,
          size: sig.size || loadedSigs[sig.type].size
        }
      }
    })
    
    console.log('✅ Signatures loaded with metadata from draft')
  }

  // Start auto-save after initialization
  startAutoSave()
  
  console.log('✅ Form initialization complete')
}

/**
 * Watch for authentication state changes
 * Initialize form when user becomes authenticated
 */
watch(isAuthenticated, async (newValue, oldValue) => {
  if (newValue && !oldValue) {
    console.log('🔐 User just authenticated, initializing form...')
    await initializeFormData()
  }
}, { immediate: false })

/**
 * Initialize form on mount
 */
onMounted(async () => {
  // Try to initialize immediately if already authenticated
  await initializeFormData()
})

/**
 * Cleanup
 */
onUnmounted(() => {
  stopAutoSave()
})

/**
 * Navigate to next step
 */
const handleNext = () => {
  // Validate payment step before proceeding
  if (currentStep.value === 4) { // Payment step
    if (!uploadedDocuments.value.payment_screenshot || !formData.payment_screenshot_path) {
      alert('Please upload the payment screenshot before proceeding to review')
      return
    }
  }
  
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
    saveDraft() // Auto-save on step change
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

/**
 * Navigate to previous step
 */
const handlePrevious = () => {
  if (currentStep.value > 0) {
    currentStep.value--
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

/**
 * Submit final application
 */
const handleSubmit = async () => {
  if (!termsAccepted.value) {
    alert('Please accept the terms and conditions to proceed')
    return
  }

  // Validate payment screenshot
  if (!uploadedDocuments.value.payment_screenshot || !formData.payment_screenshot_path) {
    alert('Please upload the payment screenshot before submitting')
    currentStep.value = 4 // Go back to payment step
    return
  }

  const result = await submitApplication()
  
  if (result) {
    console.log('✅ Application submitted successfully:', result.form_number)
    // Store the submitted application and display status
    existingApplication.value = result
    // Scroll to top to show status
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    alert('Failed to submit application. Please try again.')
  }
}

/**
 * Sign out handler
 */
const handleSignOut = async () => {
  if (confirm('Are you sure you want to sign out? Your progress will be saved.')) {
    await saveDraft()
    await signOut()
  }
}

/**
 * Format time for last saved
 */
const formatTime = (date) => {
  if (!date) return ''
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Helper functions for status display
 */
const getStatusText = (status) => {
  const statusMap = {
    'draft': 'Draft',
    'submitted': 'Under Review',
    'pending': 'Under Review',
    'approved': 'Approved',
    'rejected': 'Rejected',
    'waitlisted': 'Waitlisted'
  }
  return statusMap[status] || status
}

const getStatusColor = (status) => {
  const colorMap = {
    'draft': 'bg-gray-100 text-gray-800',
    'submitted': 'bg-yellow-100 text-yellow-800',
    'pending': 'bg-yellow-100 text-yellow-800',
    'approved': 'bg-green-100 text-green-800',
    'rejected': 'bg-red-100 text-red-800',
    'waitlisted': 'bg-blue-100 text-blue-800'
  }
  return colorMap[status] || 'bg-gray-100 text-gray-800'
}

const getStatusIcon = (status) => {
  const iconMap = {
    'draft': '📝',
    'submitted': '⏳',
    'pending': '⏳',
    'approved': '✅',
    'rejected': '❌',
    'waitlisted': '⏸️'
  }
  return iconMap[status] || '📄'
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', { 
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const printDetails = () => {
  window.print()
}

useHead({
  title: 'Admission Application - Nishkalanka Mata English School',
  meta: [
    { name: 'description', content: 'Apply for admission to Nishkalanka Mata English School for Academic Year 2026' }
  ]
})
</script>
