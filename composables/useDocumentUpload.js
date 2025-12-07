/**
 * Document Upload Composable
 * 
 * Handles file uploads to Supabase Storage and document metadata management
 * Supports validation, progress tracking, and document deletion
 * 
 * @returns {Object} Upload methods and state
 */

import { ref } from 'vue'
import { useSupabase } from './useSupabase'
import { useAuth } from './useAuth'

export function useDocumentUpload() {
  const { client } = useSupabase()
  const { user } = useAuth()
  const config = useRuntimeConfig()

  // Upload state
  const uploading = ref(false)
  const uploadProgress = ref(0)
  const error = ref(null)

  /**
   * Document type configurations
   */
  const documentConfig = {
    birth_certificate: {
      label: 'Birth Certificate (Xerox Copy)',
      maxSize: 2 * 1024 * 1024, // 2 MB
      allowedTypes: ['application/pdf', 'image/jpeg', 'image/jpg'],
      required: true
    },
    passport_photo: {
      label: 'Passport Size Photo (2 copies)',
      maxSize: 500 * 1024, // 500 KB
      allowedTypes: ['image/jpeg', 'image/jpg', 'image/png'],
      required: true
    },
    transfer_certificate: {
      label: 'Transfer Certificate (Original)',
      maxSize: 2 * 1024 * 1024, // 2 MB
      allowedTypes: ['application/pdf', 'image/jpeg', 'image/jpg'],
      required: false // Conditional based on class
    },
    previous_marksheet: {
      label: 'Mark Sheet of Previous Class',
      maxSize: 2 * 1024 * 1024, // 2 MB
      allowedTypes: ['application/pdf', 'image/jpeg', 'image/jpg'],
      required: false // Conditional based on class
    },
    payment_screenshot: {
      label: 'Payment Screenshot',
      maxSize: 2 * 1024 * 1024, // 2 MB
      allowedTypes: ['image/jpeg', 'image/jpg', 'image/png'],
      required: true
    },
    parent_signature: {
      label: 'Parent Signature Image',
      maxSize: 500 * 1024, // 500 KB
      allowedTypes: ['image/jpeg', 'image/jpg', 'image/png'],
      required: true
    },
    student_signature: {
      label: 'Student Signature Image',
      maxSize: 500 * 1024, // 500 KB
      allowedTypes: ['image/jpeg', 'image/jpg', 'image/png'],
      required: false
    }
  }

  /**
   * Validate file before upload
   * @param {File} file - File to validate
   * @param {string} documentType - Type of document
   * @returns {Object} Validation result
   */
  const validateFile = (file, documentType) => {
    console.log('🔍 Validating document type:', documentType)
    console.log('📋 Available types:', Object.keys(documentConfig))
    
    const config = documentConfig[documentType]
    
    if (!config) {
      console.error('❌ Document type not found in config:', documentType)
      console.error('Available configs:', documentConfig)
      return {
        valid: false,
        error: 'Invalid document type'
      }
    }

    // Check file size
    if (file.size > config.maxSize) {
      const maxSizeMB = (config.maxSize / 1024 / 1024).toFixed(1)
      return {
        valid: false,
        error: `File size must be less than ${maxSizeMB} MB`
      }
    }

    // Check file type
    if (!config.allowedTypes.includes(file.type)) {
      const allowedExtensions = config.allowedTypes
        .map(type => type.split('/')[1].toUpperCase())
        .join(', ')
      return {
        valid: false,
        error: `Only ${allowedExtensions} files are allowed`
      }
    }

    return { valid: true }
  }

  /**
   * Upload document to Supabase Storage
   * @param {File} file - File to upload
   * @param {string} documentType - Type of document  
   * @param {string} applicationId - Application ID (optional for drafts)
   * @returns {Promise<Object|null>} Document metadata or null
   */
  const uploadDocument = async (file, documentType, applicationId = null) => {
    if (!user.value) {
      error.value = 'User not authenticated'
      return { success: false, error: 'User not authenticated' }
    }

    try {
      uploading.value = true
      uploadProgress.value = 0
      error.value = null

      console.log('📤 Uploading document:', file, documentType)
      console.log('Document type received:', documentType)
      console.log('Available types:', Object.keys(documentConfig))

      // Validate file
      const validation = validateFile(file, documentType)
      if (!validation.valid) {
        throw new Error(validation.error)
      }

      // Generate file path - use email if no applicationId
      const fileExt = file.name.split('.').pop()
      const fileName = `${documentType}.${fileExt}`
      const identifier = applicationId || user.value.email.replace('@', '_').replace('.', '_')
      const filePath = `${user.value.id}/${identifier}/${fileName}`

      console.log('Storage path:', filePath)

      // Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await client.storage
        .from(config.public.storageBucket || 'admission-documents')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true // Replace if exists
        })

      if (uploadError) throw uploadError

      uploadProgress.value = 50

      // Get signed URL (works for both private and public buckets)
      // Valid for 7 days (604800 seconds)
      const { data: urlData, error: urlError } = await client.storage
        .from(config.public.storageBucket || 'admission-documents')
        .createSignedUrl(filePath, 60 * 60 * 24 * 7)

      if (urlError) {
        console.error('❌ Error creating signed URL:', urlError)
        throw urlError
      }

      uploadProgress.value = 75

      // Only save to database if applicationId exists
      if (applicationId) {
        const documentMetadata = {
          application_id: applicationId,
          document_type: documentType,
          file_name: file.name,
          file_size: file.size,
          file_type: file.type,
          storage_path: filePath,
          storage_url: urlData.publicUrl
        }

        const { data: docData, error: docError } = await client
          .from('documents')
          .upsert([documentMetadata], {
            onConflict: 'application_id,document_type'
          })
          .select()
          .single()

        if (docError) throw docError
      }

      uploadProgress.value = 100

      console.log('✅ Document uploaded successfully')
      console.log('📸 Preview URL:', urlData.signedUrl)
      
      return {
        success: true,
        url: urlData.signedUrl,
        path: filePath,
        name: file.name,
        size: file.size
      }

    } catch (err) {
      console.error('❌ Upload error:', err)
      error.value = err.message || 'Failed to upload document'
      return { success: false, error: error.value }
      return null
    } finally {
      uploading.value = false
      setTimeout(() => {
        uploadProgress.value = 0
      }, 1000)
    }
  }

  /**
   * Delete document from Storage (and database if documentId provided)
   * @param {string} storagePath - Path in Supabase Storage (required)
   * @param {string} documentId - Document ID from database (optional, for submitted applications)
   * @returns {Promise<boolean>} Success status
   */
  const deleteDocument = async (storagePath, documentId = null) => {
    if (!user.value) {
      error.value = 'User not authenticated'
      return false
    }

    try {
      error.value = null

      console.log('🗑️ Deleting document from storage:', storagePath)

      // Delete from storage
      const { error: storageError } = await client.storage
        .from(config.public.storageBucket || 'admission-documents')
        .remove([storagePath])

      if (storageError) {
        console.error('❌ Storage deletion error:', storageError)
        throw storageError
      }

      console.log('✅ Document deleted from storage')

      // Only delete from database if documentId is provided (for submitted applications)
      if (documentId) {
        console.log('🗑️ Deleting document from database:', documentId)
        
        const { error: dbError } = await client
          .from('documents')
          .delete()
          .eq('id', documentId)

        if (dbError) {
          console.warn('⚠️ Database deletion warning:', dbError)
          // Continue anyway - storage is already deleted
        } else {
          console.log('✅ Document deleted from database')
        }
      }

      console.log('✅ Document deletion complete')
      return true

    } catch (err) {
      console.error('❌ Delete error:', err)
      error.value = err.message || 'Failed to delete document'
      return false
    }
  }

  /**
   * Get all documents for an application
   * @param {string} applicationId - Application ID
   * @returns {Promise<Array>} Array of document records
   */
  const getDocuments = async (applicationId) => {
    if (!applicationId) {
      return []
    }

    try {
      error.value = null

      const { data, error: fetchError } = await client
        .from('documents')
        .select('*')
        .eq('application_id', applicationId)
        .order('uploaded_at', { ascending: false })

      if (fetchError) throw fetchError

      return data || []

    } catch (err) {
      console.error('❌ Error fetching documents:', err)
      error.value = 'Failed to load documents'
      return []
    }
  }

  /**
   * Check if a document type is uploaded
   * @param {Array} documents - Array of document records
   * @param {string} documentType - Type to check
   * @returns {Object|null} Document record or null
   */
  const hasDocument = (documents, documentType) => {
    return documents.find(doc => doc.document_type === documentType) || null
  }

  /**
   * Get human-readable file size
   * @param {number} bytes - File size in bytes
   * @returns {string} Formatted size
   */
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  /**
   * Load documents from storage paths (regenerate signed URLs)
   * Used for loading draft documents when user returns
   * @param {Object} documentPaths - Object with document type as key and storage path as value
   * @returns {Promise<Object>} Object with document type as key and { url, path } as value
   */
  const loadDocumentsFromPaths = async (documentPaths) => {
    if (!user.value) {
      console.warn('⚠️ User not authenticated, cannot load documents')
      return {}
    }

    const loadedDocuments = {}
    
    try {
      console.log('📂 Loading documents from paths:', documentPaths)
      
      // Process each document type
      for (const [documentType, storagePath] of Object.entries(documentPaths)) {
        if (!storagePath) continue // Skip if no path saved
        
        try {
          // Generate fresh signed URL (7 days validity)
          const { data: urlData, error: urlError } = await client.storage
            .from(config.public.storageBucket || 'admission-documents')
            .createSignedUrl(storagePath, 60 * 60 * 24 * 7)

          if (urlError) {
            console.error(`❌ Error loading ${documentType}:`, urlError)
            continue
          }

          if (urlData?.signedUrl) {
            loadedDocuments[documentType] = {
              url: urlData.signedUrl,
              path: storagePath
            }
            console.log(`✅ Loaded ${documentType}`)
          }
        } catch (err) {
          console.error(`❌ Error processing ${documentType}:`, err)
        }
      }
      
      console.log('✅ Documents loaded:', Object.keys(loadedDocuments))
      return loadedDocuments
      
    } catch (err) {
      console.error('❌ Error loading documents:', err)
      return {}
    }
  }

  /**
   * Upload signature image
   * @param {Blob} blob - Signature image blob
   * @param {string} signatureType - 'parent' or 'student'
   * @param {string} applicationId - Application ID
   * @returns {Promise<string|null>} Storage URL or null
   */
  const uploadSignature = async (blob, signatureType, applicationId) => {
    if (!user.value || !applicationId) {
      error.value = 'User or application not found'
      return null
    }

    try {
      uploading.value = true
      error.value = null

      const fileName = `${signatureType}_signature.png`
      const filePath = `${user.value.id}/${applicationId}/signatures/${fileName}`

      console.log('✍️ Uploading signature:', signatureType)

      // Upload to storage
      const { data, error: uploadError } = await client.storage
        .from(config.public.storageBucket || 'admission-documents')
        .upload(filePath, blob, {
          contentType: 'image/png',
          cacheControl: '3600',
          upsert: true
        })

      if (uploadError) throw uploadError

      // Get public URL
      const { data: urlData } = client.storage
        .from(config.public.storageBucket || 'admission-documents')
        .getPublicUrl(filePath)

      console.log('✅ Signature uploaded successfully')
      
      return urlData.publicUrl

    } catch (err) {
      console.error('❌ Signature upload error:', err)
      error.value = 'Failed to upload signature'
      return null
    } finally {
      uploading.value = false
    }
  }

  return {
    // State
    uploading,
    uploadProgress,
    error,
    
    // Configuration
    documentConfig,
    
    // Methods
    validateFile,
    uploadDocument,
    deleteDocument,
    getDocuments,
    hasDocument,
    formatFileSize,
    uploadSignature,
    loadDocumentsFromPaths
  }
}
