import { defineStore } from 'pinia'
import { useAuth } from '~/composables/useAuth'

export const useAdmissionFormStore = defineStore('admissionForm', {
  state: () => ({
    formData: {
      // Student info
      fullName: '',
      dob: '',
      gender: '',
      category: '',
      religion: '',
      aadharNo: '',
      studentMobile: '',
      academicQualification: '',
      passingYear: '',
      prevSchool: '',
      
      // Parent info
      fatherName: '',
      fatherOccupation: '',
      motherName: '',
      motherOccupation: '',
      annualIncome: '',
      parentMobile: '',
      email: '',
      address: '',
      
      // Document uploads
      documents: {
        markSheet: null,
        admitCard: null,
        registrationCert: null,
        incomeCert: null,
        casteCert: null,
        aadharCard: null,
        bankPassbook: null
      },
      
      // Additional info
      comments: '',
      declaration: false
    },
    currentStep: 0,
    isSubmitting: false,
    formSubmitted: false,
    referenceNumber: '',
    isDraftLoaded: false,
    lastSaved: null,
    error: null,
    paymentStatus: null,
    paymentIntent: null
  }),
  
  getters: {
    isAuthenticated() {
      const { user } = useAuth()
      return !!user.value
    },
    
    userEmail() {
      const { user } = useAuth()
      return user.value?.email || ''
    },
    
    isStepValid() {
      switch (this.currentStep) {
        case 0: // Confirmation step
          return true
          
        case 1: // Student info
          return this.formData.fullName && this.formData.dob && this.formData.gender
          
        case 2: // Parent info
          return this.formData.fatherName && this.formData.motherName && this.formData.address
          
        case 3: // Document upload
          // This will be handled by the document component's validation
          return true
          
        case 4: // Additional info
          return this.formData.declaration
          
        default:
          return false
      }
    }
  },
  
  actions: {
    // Initialize form data with user email
    initForm() {
      const { user } = useAuth()
      if (user.value?.email) {
        this.formData.email = user.value.email
      }
    },
    
    // Update form field
    updateField(field, value) {
      if (field.includes('.')) {
        // Handle nested objects like documents.markSheet
        const [object, key] = field.split('.')
        this.formData[object][key] = value
      } else {
        this.formData[field] = value
      }
      
      this.autoSaveDraft()
    },
    
    // Navigation
    nextStep() {
      if (this.currentStep < 5) { // assuming 5 steps including payment
        this.currentStep++
        this.autoSaveDraft()
      }
    },
    
    prevStep() {
      if (this.currentStep > 0) {
        this.currentStep--
        this.autoSaveDraft()
      }
    },
    
    // Auto-save draft with debounce
    async autoSaveDraft() {
      if (this.$saveDraftTimeout) {
        clearTimeout(this.$saveDraftTimeout)
      }
      
      this.$saveDraftTimeout = setTimeout(async () => {
        await this.saveDraft()
      }, 2000)
    },
    
    // Save draft to Supabase
    async saveDraft() {
      try {
        if (!this.isAuthenticated) return
        
        const { data, error } = await $fetch('/api/application-draft', {
          method: 'POST',
          body: {
            email: this.userEmail,
            action: 'save',
            formData: this.formData
          }
        })
        
        if (error) throw new Error(error)
        
        this.lastSaved = new Date()
        return data
      } catch (err) {
        console.error('Error saving draft:', err)
        this.error = 'Failed to save draft'
      }
    },
    
    // Load draft from Supabase
    async loadDraft() {
      try {
        if (!this.isAuthenticated) return
        
        const { data, success, message } = await $fetch('/api/application-draft', {
          method: 'POST',
          body: {
            email: this.userEmail,
            action: 'load'
          }
        })
        
        if (success && data) {
          // Merge data into form, preserving document references
          Object.keys(data).forEach(key => {
            if (key !== 'documents' && this.formData[key] !== undefined) {
              this.formData[key] = data[key]
            }
          })
          
          this.isDraftLoaded = true
          return true
        }
        
        return false
      } catch (err) {
        console.error('Error loading draft:', err)
        this.error = 'Failed to load draft'
        return false
      }
    },
    
    // Submit form and create payment intent
    async submitForm() {
      try {
        this.isSubmitting = true
        
        // Save as submitted in Supabase
        const { success, referenceNumber } = await $fetch('/api/application-submit', {
          method: 'POST',
          body: {
            email: this.userEmail,
            formData: this.formData
          }
        })
        
        if (!success) throw new Error('Failed to submit application')
        
        this.referenceNumber = referenceNumber
        
        // Create payment session
        const { sessionId, url } = await $fetch('/api/stripe/create-checkout', {
          method: 'POST',
          body: {
            email: this.userEmail,
            referenceNumber
          }
        })
        
        // Redirect to payment
        window.location.href = url
        return true
      } catch (err) {
        console.error('Error submitting form:', err)
        this.error = err.message || 'Failed to submit application'
        this.isSubmitting = false
        return false
      }
    },
    
    // Reset form state
    resetForm() {
      this.currentStep = 0
      this.isSubmitting = false
      this.formSubmitted = false
      this.referenceNumber = ''
      this.isDraftLoaded = false
      this.lastSaved = null
      this.error = null
      this.paymentStatus = null
      this.paymentIntent = null
    },
    
    // Check application status
    async checkApplicationStatus() {
      try {
        if (!this.isAuthenticated) {
          console.log('[STORE] Not authenticated, returning null status');
          return null;
        }
        
        console.log('[STORE] Checking application status for', this.userEmail);
        
        const response = await $fetch('/api/check-admission', {
          method: 'POST',
          body: {
            email: this.userEmail
          }
        });
        
        console.log('[STORE] Status check response:', response);
        
        return response.status;
      } catch (err) {
        console.error('[STORE] Error checking application status:', err);
        this.error = 'Failed to check application status';
        return null;
      }
    }
  }
})
