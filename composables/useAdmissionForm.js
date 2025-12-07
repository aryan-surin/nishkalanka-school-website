/**
 * Admission Form Store Composable
 * 
 * Manages form state, validation, auto-save, and submission
 * Handles draft creation, updates, and final submission
 * 
 * @returns {Object} Form state and methods
 */

import { ref, reactive, computed, watch } from 'vue'
import { useSupabase } from './useSupabase'
import { useAuth } from './useAuth'

// Auto-save interval (30 seconds)
const AUTO_SAVE_INTERVAL = 30000

export function useAdmissionForm() {
  const { client } = useSupabase()
  const { user } = useAuth()

  // Form state
  const formData = reactive({
    // General Information
    admission_for_class: '',
    academic_year: '2026',
    
    // Student Details
    student_name: '',
    date_of_birth: '',
    place_of_birth: '',
    
    // Father's Details
    father_name: '',
    father_religion: '',
    father_occupation: '',
    father_nationality: 'Indian',
    
    // Mother's Details
    mother_name: '',
    mother_religion: '',
    mother_occupation: '',
    mother_nationality: 'Indian',
    
    // Guardian & Address
    local_guardian: '',
    current_address: '',
    permanent_address: '',
    last_school_attended: '',
    caste: '',
    mobile_number: '',
    
    // Digital Signatures (keeping URL for backward compatibility, but using path/name/size for drafts)
    parent_signature_url: null,
    student_signature_url: null,
    parent_signature_path: null,
    parent_signature_name: null,
    parent_signature_size: null,
    student_signature_path: null,
    student_signature_name: null,
    student_signature_size: null,
    
    // Document Storage Paths (stored in DB, not signed URLs which expire)
    birth_certificate_path: null,
    passport_photo_path: null,
    transfer_certificate_path: null,
    previous_marksheet_path: null,
    
    // Document Metadata (filename and size for better UX)
    birth_certificate_name: null,
    birth_certificate_size: null,
    passport_photo_name: null,
    passport_photo_size: null,
    transfer_certificate_name: null,
    transfer_certificate_size: null,
    previous_marksheet_name: null,
    previous_marksheet_size: null,
    
    // Payment Details
    payment_screenshot_path: null,
    payment_screenshot_name: null,
    payment_screenshot_size: null,
    payment_amount: 300,
    payment_status: 'pending'
  })

  // Application metadata
  const applicationId = ref(null)
  const formNumber = ref(null)
  const status = ref('draft')
  
  // UI state
  const isReady = ref(true)  // Form data is ready to render
  const loading = ref(false)
  const saving = ref(false)
  const error = ref(null)
  const lastSaved = ref(null)
  
  // Auto-save timer
  let autoSaveTimer = null

  /**
   * Class options for dropdown
   */
  const classOptions = [
    'Nursery',
    'Class I',
    'Class II',
    'Class III',
    'Class IV',
    'Class V',
    'Class VI',
    'Class VII',
    'Class VIII',
    'Class IX'
  ]

  /**
   * Religion options
   */
  const religionOptions = [
    'Hindu',
    'Muslim',
    'Christian',
    'Sikh',
    'Jain',
    'Buddhist',
    'Other'
  ]

  /**
   * Caste options
   */
  const casteOptions = [
    'General',
    'OBC',
    'SC',
    'ST',
    'Other'
  ]

  /**
   * Check if form is valid for submission
   */
  const isValid = computed(() => {
    return !!(
      formData.admission_for_class &&
      formData.student_name &&
      formData.date_of_birth &&
      formData.father_name &&
      formData.mother_name &&
      formData.current_address &&
      formData.permanent_address &&
      formData.caste &&
      formData.mobile_number
    )
  })

  /**
   * Check if documents are required based on class
   */
  const requiredDocuments = computed(() => {
    const docs = ['birth_certificate', 'passport_photo']
    
    // Transfer certificate required for Class I to IX
    if (formData.admission_for_class && formData.admission_for_class !== 'Nursery') {
      docs.push('transfer_certificate')
    }
    
    // Marksheet required for Class II to IX
    if (formData.admission_for_class && !['Nursery', 'Class I'].includes(formData.admission_for_class)) {
      docs.push('previous_marksheet')
    }
    
    return docs
  })

  /**
   * Check if user has already submitted application for current academic year
   * @param {string} email - User email
   * @returns {Promise<Object|null>} Submitted application or null
   */
  const checkExistingSubmission = async (email) => {
    if (!email) return null

    try {
      const { data, error: fetchError } = await client
        .from('applications')
        .select('*')
        .eq('email', email)
        .eq('academic_year', '2026')
        .eq('status', 'submitted')
        .maybeSingle()

      if (fetchError) throw fetchError
      return data
    } catch (err) {
      console.error('Error checking existing submission:', err)
      return null
    }
  }

  /**
   * Load existing draft application
   * @param {string} email - User email
   * @returns {Promise<boolean>} Success status
   */
  const loadDraft = async (email) => {
    if (!email) {
      console.error('Email required to load draft')
      return false
    }

    try {
      loading.value = true
      error.value = null

      console.log('📂 Loading draft for:', email)

      const { data, error: fetchError } = await client
        .from('applications')
        .select('*')
        .eq('email', email)
        .eq('academic_year', '2026')
        .eq('status', 'draft')
        .maybeSingle()

      if (fetchError) throw fetchError

      if (data) {
        // Populate form with draft data - map database columns to formData fields
        Object.assign(formData, {
          admission_for_class: data.admission_for_class || '',
          student_name: data.student_name || '',
          date_of_birth: data.date_of_birth || '',
          place_of_birth: data.place_of_birth || '',
          father_name: data.father_name || '',
          father_religion: data.father_religion || '',
          father_occupation: data.father_occupation || '',
          father_nationality: data.father_nationality || 'Indian',
          mother_name: data.mother_name || '',
          mother_religion: data.mother_religion || '',
          mother_occupation: data.mother_occupation || '',
          mother_nationality: data.mother_nationality || 'Indian',
          local_guardian: data.local_guardian_name || '',
          current_address: data.local_residence || '',
          permanent_address: data.permanent_address || '',
          last_school_attended: data.last_school_attended || '',
          caste: data.caste || '',
          mobile_number: data.mobile_number || '',
          parent_signature_url: data.parent_signature_url || null,
          student_signature_url: data.student_signature_url || null,
          parent_signature_path: data.parent_signature_path || null,
          parent_signature_name: data.parent_signature_name || null,
          parent_signature_size: data.parent_signature_size || null,
          student_signature_path: data.student_signature_path || null,
          student_signature_name: data.student_signature_name || null,
          student_signature_size: data.student_signature_size || null,
          birth_certificate_path: data.birth_certificate_path || null,
          passport_photo_path: data.passport_photo_path || null,
          transfer_certificate_path: data.transfer_certificate_path || null,
          previous_marksheet_path: data.previous_marksheet_path || null,
          birth_certificate_name: data.birth_certificate_name || null,
          birth_certificate_size: data.birth_certificate_size || null,
          passport_photo_name: data.passport_photo_name || null,
          passport_photo_size: data.passport_photo_size || null,
          transfer_certificate_name: data.transfer_certificate_name || null,
          transfer_certificate_size: data.transfer_certificate_size || null,
          previous_marksheet_name: data.previous_marksheet_name || null,
          previous_marksheet_size: data.previous_marksheet_size || null,
          payment_screenshot_path: data.payment_screenshot_path || null,
          payment_screenshot_name: data.payment_screenshot_name || null,
          payment_screenshot_size: data.payment_screenshot_size || null,
          payment_amount: data.payment_amount || 300,
          payment_status: data.payment_status || 'pending'
        })

        applicationId.value = data.id
        formNumber.value = data.form_number
        status.value = data.status
        lastSaved.value = new Date(data.updated_at)

        console.log('✅ Draft loaded successfully:', data.id)
        return true
      } else {
        console.log('ℹ️ No existing draft found')
        return false
      }

    } catch (err) {
      // Silently handle errors if table doesn't exist yet or RLS blocks access
      if (err?.code === 'PGRST116' || err?.message?.includes('relation') || err?.message?.includes('does not exist')) {
        console.log('ℹ️ Applications table not set up yet - starting fresh')
      } else {
        console.error('❌ Error loading draft:', err)
        error.value = 'Failed to load existing application'
      }
      return false
    } finally {
      loading.value = false
    }
  }

  /**
   * Save form as draft
   * @returns {Promise<boolean>} Success status
   */
  const saveDraft = async () => {
    // Check if user is authenticated using user object or email
    const currentUser = user.value
    if (!currentUser || !currentUser.id) {
      console.log('⚠️ Cannot save - user not authenticated')
      return false
    }

    try {
      saving.value = true
      error.value = null

      console.log('💾 Saving draft...')

      // Map formData fields to database column names
      const payload = {
        user_id: currentUser.id,
        email: currentUser.email,
        status: 'draft',
        academic_year: formData.academic_year || '2026',
        
        // General Information
        admission_for_class: formData.admission_for_class,
        
        // Student Details
        student_name: formData.student_name,
        date_of_birth: formData.date_of_birth,
        place_of_birth: formData.place_of_birth,
        
        // Father's Details
        father_name: formData.father_name,
        father_religion: formData.father_religion,
        father_occupation: formData.father_occupation,
        father_nationality: formData.father_nationality,
        
        // Mother's Details
        mother_name: formData.mother_name,
        mother_religion: formData.mother_religion,
        mother_occupation: formData.mother_occupation,
        mother_nationality: formData.mother_nationality,
        
        // Guardian & Address - Map to correct database column names
        local_guardian_name: formData.local_guardian,
        local_residence: formData.current_address,
        permanent_address: formData.permanent_address,
        last_school_attended: formData.last_school_attended,
        caste: formData.caste,
        mobile_number: formData.mobile_number,
        
        // Digital Signatures
        parent_signature_url: formData.parent_signature_url,
        student_signature_url: formData.student_signature_url,
        parent_signature_path: formData.parent_signature_path || null,
        parent_signature_name: formData.parent_signature_name || null,
        parent_signature_size: formData.parent_signature_size || null,
        student_signature_path: formData.student_signature_path || null,
        student_signature_name: formData.student_signature_name || null,
        student_signature_size: formData.student_signature_size || null,
        
        // Document Storage Paths (for draft persistence)
        birth_certificate_path: formData.birth_certificate_path || null,
        passport_photo_path: formData.passport_photo_path || null,
        transfer_certificate_path: formData.transfer_certificate_path || null,
        previous_marksheet_path: formData.previous_marksheet_path || null,
        
        // Document Metadata (filename and size)
        birth_certificate_name: formData.birth_certificate_name || null,
        birth_certificate_size: formData.birth_certificate_size || null,
        passport_photo_name: formData.passport_photo_name || null,
        passport_photo_size: formData.passport_photo_size || null,
        transfer_certificate_name: formData.transfer_certificate_name || null,
        transfer_certificate_size: formData.transfer_certificate_size || null,
        previous_marksheet_name: formData.previous_marksheet_name || null,
        previous_marksheet_size: formData.previous_marksheet_size || null,
        
        // Payment Screenshot
        payment_screenshot_path: formData.payment_screenshot_path || null,
        payment_screenshot_name: formData.payment_screenshot_name || null,
        payment_screenshot_size: formData.payment_screenshot_size || null,
        payment_amount: formData.payment_amount || 300,
        payment_status: formData.payment_status || 'pending'
      }

      let result

      if (applicationId.value) {
        // Update existing draft
        const { data, error: updateError } = await client
          .from('applications')
          .update(payload)
          .eq('id', applicationId.value)
          .select()
          .single()

        if (updateError) throw updateError
        result = data

      } else {
        // Create new draft
        const { data, error: insertError } = await client
          .from('applications')
          .insert([payload])
          .select()
          .single()

        if (insertError) throw insertError
        result = data
        
        applicationId.value = result.id
      }

      formNumber.value = result.form_number
      lastSaved.value = new Date()

      console.log('✅ Draft saved successfully')
      return true

    } catch (err) {
      // Better error logging
      console.error('❌ Error saving draft:', err)
      console.error('Error details:', {
        message: err.message,
        details: err.details,
        hint: err.hint,
        code: err.code
      })
      
      // Silently handle errors if table doesn't exist yet
      if (err?.code === 'PGRST116' || err?.message?.includes('relation') || err?.message?.includes('does not exist')) {
        console.log('⚠️ Applications table not set up yet - cannot save draft')
        error.value = 'Database not configured. Please contact administrator.'
      } else if (err?.code === '42703') {
        // PostgreSQL error code for "column does not exist"
        console.error('⚠️ Column mismatch detected. Error:', err.message)
        error.value = 'Database schema mismatch. Please contact administrator.'
      } else {
        error.value = 'Failed to save draft: ' + (err.message || 'Unknown error')
      }
      return false
    } finally {
      saving.value = false
    }
  }

  /**
   * Submit application
   * @returns {Promise<Object|null>} Submitted application or null
   */
  const submitApplication = async () => {
    if (!isValid.value) {
      error.value = 'Please fill all required fields'
      return null
    }

    if (!user.value) {
      error.value = 'User not authenticated'
      return null
    }

    try {
      loading.value = true
      error.value = null

      console.log('📤 Submitting application...')

      // Map formData fields to database column names
      const payload = {
        user_id: user.value.id,
        email: user.value.email,
        status: 'submitted',
        submitted_at: new Date().toISOString(),
        academic_year: formData.academic_year || '2026',
        
        // General Information
        admission_for_class: formData.admission_for_class,
        
        // Student Details
        student_name: formData.student_name,
        date_of_birth: formData.date_of_birth,
        place_of_birth: formData.place_of_birth,
        
        // Father's Details
        father_name: formData.father_name,
        father_religion: formData.father_religion,
        father_occupation: formData.father_occupation,
        father_nationality: formData.father_nationality,
        
        // Mother's Details
        mother_name: formData.mother_name,
        mother_religion: formData.mother_religion,
        mother_occupation: formData.mother_occupation,
        mother_nationality: formData.mother_nationality,
        
        // Guardian & Address - Map to correct database column names
        local_guardian_name: formData.local_guardian,
        local_residence: formData.current_address,
        permanent_address: formData.permanent_address,
        last_school_attended: formData.last_school_attended,
        caste: formData.caste,
        mobile_number: formData.mobile_number,
        
        // Digital Signatures
        parent_signature_url: formData.parent_signature_url,
        student_signature_url: formData.student_signature_url,
        parent_signature_path: formData.parent_signature_path || null,
        parent_signature_name: formData.parent_signature_name || null,
        parent_signature_size: formData.parent_signature_size || null,
        student_signature_path: formData.student_signature_path || null,
        student_signature_name: formData.student_signature_name || null,
        student_signature_size: formData.student_signature_size || null,
        
        // Document Storage Paths (for final submission)
        birth_certificate_path: formData.birth_certificate_path || null,
        passport_photo_path: formData.passport_photo_path || null,
        transfer_certificate_path: formData.transfer_certificate_path || null,
        previous_marksheet_path: formData.previous_marksheet_path || null,
        
        // Document Metadata (filename and size)
        birth_certificate_name: formData.birth_certificate_name || null,
        birth_certificate_size: formData.birth_certificate_size || null,
        passport_photo_name: formData.passport_photo_name || null,
        passport_photo_size: formData.passport_photo_size || null,
        transfer_certificate_name: formData.transfer_certificate_name || null,
        transfer_certificate_size: formData.transfer_certificate_size || null,
        previous_marksheet_name: formData.previous_marksheet_name || null,
        previous_marksheet_size: formData.previous_marksheet_size || null
      }

      let result

      if (applicationId.value) {
        // Update existing draft to submitted
        const { data, error: updateError } = await client
          .from('applications')
          .update(payload)
          .eq('id', applicationId.value)
          .select()
          .single()

        if (updateError) throw updateError
        result = data

      } else {
        // Create new application directly as submitted
        const { data, error: insertError } = await client
          .from('applications')
          .insert([payload])
          .select()
          .single()

        if (insertError) throw insertError
        result = data
      }

      applicationId.value = result.id
      formNumber.value = result.form_number
      status.value = 'submitted'

      console.log('✅ Application submitted successfully:', result.form_number)
      
      // Send confirmation email to applicant (non-blocking)
      try {
        console.log('📧 Sending confirmation email to applicant...')
        await $fetch('/api/admissions/send-confirmation-email', {
          method: 'POST',
          body: {
            to: user.value.email,
            formNumber: result.form_number,
            studentName: formData.student_name,
            className: formData.admission_for_class,
            submittedAt: result.submitted_at || new Date().toISOString()
          }
        })
        console.log('✅ Confirmation email sent to applicant')
      } catch (emailError) {
        console.error('⚠️ Failed to send confirmation email:', emailError)
        // Don't fail submission if email fails
      }

      // Send notification to admin (non-blocking)
      try {
        console.log('📧 Sending notification to admin...')
        await $fetch('/api/admissions/send-admin-notification', {
          method: 'POST',
          body: {
            formNumber: result.form_number,
            studentName: formData.student_name,
            className: formData.admission_for_class,
            parentEmail: user.value.email,
            mobileNumber: formData.mobile_number,
            submittedAt: result.submitted_at || new Date().toISOString(),
            applicationId: result.id
          }
        })
        console.log('✅ Admin notification sent')
      } catch (emailError) {
        console.error('⚠️ Failed to send admin notification:', emailError)
        // Don't fail submission if email fails
      }
      
      // Stop auto-save
      stopAutoSave()

      return result

    } catch (err) {
      console.error('❌ Error submitting application:', err)
      console.error('Error details:', {
        message: err.message,
        details: err.details,
        hint: err.hint,
        code: err.code
      })
      error.value = 'Failed to submit application. Please try again.'
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Start auto-save
   */
  const startAutoSave = () => {
    if (autoSaveTimer) return // Already running

    console.log('⏱️ Auto-save enabled (every 30 seconds)')
    
    autoSaveTimer = setInterval(async () => {
      // Only auto-save if user is authenticated and status is draft
      if (user.value && user.value.id && status.value === 'draft') {
        console.log('💾 Auto-saving...')
        await saveDraft()
      }
    }, AUTO_SAVE_INTERVAL)
  }

  /**
   * Stop auto-save
   */
  const stopAutoSave = () => {
    if (autoSaveTimer) {
      clearInterval(autoSaveTimer)
      autoSaveTimer = null
      console.log('⏹️ Auto-save disabled')
    }
  }

  /**
   * Reset form
   */
  const resetForm = () => {
    Object.assign(formData, {
      admission_for_class: '',
      academic_year: '2026',
      student_name: '',
      date_of_birth: '',
      place_of_birth: '',
      father_name: '',
      father_religion: '',
      father_occupation: '',
      father_nationality: 'Indian',
      mother_name: '',
      mother_religion: '',
      mother_occupation: '',
      mother_nationality: 'Indian',
      local_guardian: '',
      current_address: '',
      permanent_address: '',
      last_school_attended: '',
      caste: '',
      mobile_number: '',
      parent_signature_url: null,
      student_signature_url: null
    })

    applicationId.value = null
    formNumber.value = null
    status.value = 'draft'
    lastSaved.value = null
    error.value = null
  }

  return {
    // Form data
    formData,
    
    // Metadata
    applicationId,
    formNumber,
    status,
    
    // UI state
    isReady,
    loading,
    saving,
    error,
    lastSaved,
    
    // Options
    classOptions,
    religionOptions,
    casteOptions,
    
    // Computed
    isValid,
    requiredDocuments,
    
    // Methods
    checkExistingSubmission,
    loadDraft,
    saveDraft,
    submitApplication,
    startAutoSave,
    stopAutoSave,
    resetForm
  }
}
