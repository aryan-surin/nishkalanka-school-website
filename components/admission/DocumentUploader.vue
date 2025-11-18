<!--
  Document Uploader Component
  
  Purpose: Handle document uploads with drag-drop, preview, and progress tracking
  
  Props:
  - label: Document label (e.g., "Birth Certificate")
  - documentType: Document type key (e.g., "birth_certificate")
  - required: Whether document is required
  - accept: Accepted file types (default: "image/jpeg,image/jpg,image/png,application/pdf")
  - maxSize: Maximum file size in MB (default: 2)
  
  Features:
  - Drag and drop upload
  - File preview (thumbnail for images, icon for PDFs)
  - Upload progress indicator
  - File validation (type and size)
  - Delete uploaded file
  - Integration with Supabase Storage
  
  Dependencies:
  - useDocumentUpload composable
  - useAuth composable
-->

<template>
  <div class="border-2 border-dashed rounded-lg p-4 transition-colors"
       :class="[
         isDragging ? 'border-primary bg-blue-50' : 'border-gray-300',
         uploadError ? 'border-red-300 bg-red-50' : ''
       ]"
       @dragover.prevent="isDragging = true"
       @dragleave.prevent="isDragging = false"
       @drop.prevent="handleDrop">
    
    <!-- Label -->
    <div class="flex items-center justify-between mb-2">
      <label class="block text-sm font-semibold text-gray-700">
        {{ label }}
        <span v-if="required" class="text-red-500">*</span>
      </label>
      
      <span v-if="uploadedFile" class="text-xs text-green-600 font-medium">
        ✓ Uploaded
      </span>
    </div>

    <!-- Upload Area -->
    <div v-if="!uploadedFile && !uploading">
      <div class="text-center py-6">
        <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        
        <p class="mt-2 text-sm text-gray-600">
          <span class="font-semibold text-primary cursor-pointer hover:underline" @click="triggerFileInput">
            Click to upload
          </span>
          or drag and drop
        </p>
        
        <p class="text-xs text-gray-500 mt-1">
          {{ accept.includes('pdf') ? 'PDF, ' : '' }}JPG, PNG up to {{ maxSize }}MB
        </p>
      </div>

      <input
        ref="fileInput"
        type="file"
        :accept="accept"
        @change="handleFileSelect"
        class="hidden"
      />
    </div>

    <!-- Upload Progress -->
    <div v-if="uploading" class="py-4">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm text-gray-700">Uploading...</span>
        <span class="text-sm font-semibold text-primary">{{ uploadProgress }}%</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2">
        <div class="bg-primary h-2 rounded-full transition-all duration-300"
             :style="{ width: uploadProgress + '%' }">
        </div>
      </div>
    </div>

    <!-- File Preview -->
    <div v-if="uploadedFile" class="flex items-center gap-3 py-2">
      <!-- Thumbnail/Icon -->
      <div class="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
        <img v-if="isImage(uploadedFile.name)" :src="uploadedFile.url" alt="Preview" class="w-full h-full object-cover"/>
        <svg v-else class="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
        </svg>
      </div>

      <!-- File Info -->
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-gray-900 truncate">
          {{ uploadedFile.name }}
        </p>
        <p class="text-xs text-gray-500">
          {{ formatFileSize(uploadedFile.size) }}
        </p>
      </div>

      <!-- Actions -->
      <div class="flex gap-2">
        <a v-if="uploadedFile.url" :href="uploadedFile.url" target="_blank"
           class="p-2 text-primary hover:bg-blue-50 rounded-lg transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
          </svg>
        </a>
        
        <button @click="handleDelete" :disabled="deleting"
                class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Error Message -->
    <div v-if="uploadError" class="mt-2 text-sm text-red-600">
      {{ uploadError }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  documentType: {
    type: String,
    required: true
  },
  required: {
    type: Boolean,
    default: false
  },
  accept: {
    type: String,
    default: 'image/jpeg,image/jpg,image/png,application/pdf'
  },
  maxSize: {
    type: Number,
    default: 2 // MB
  },
  modelValue: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'upload-success', 'upload-error'])

const { uploadDocument, deleteDocument } = useDocumentUpload()
const { user } = useAuth()

// State
const fileInput = ref(null)
const isDragging = ref(false)
const uploading = ref(false)
const deleting = ref(false)
const uploadProgress = ref(0)
const uploadError = ref(null)
const uploadedFile = ref(props.modelValue)

// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  uploadedFile.value = newValue
})

/**
 * Trigger file input click
 */
const triggerFileInput = () => {
  fileInput.value?.click()
}

/**
 * Handle file selection from input
 */
const handleFileSelect = (event) => {
  const file = event.target.files?.[0]
  if (file) {
    uploadFile(file)
  }
}

/**
 * Handle drag and drop
 */
const handleDrop = (event) => {
  isDragging.value = false
  const file = event.dataTransfer.files?.[0]
  if (file) {
    uploadFile(file)
  }
}

/**
 * Upload file to Supabase
 */
const uploadFile = async (file) => {
  uploadError.value = null

  // Validate file type
  const fileType = file.type
  const acceptedTypes = props.accept.split(',').map(t => t.trim())
  if (!acceptedTypes.includes(fileType)) {
    uploadError.value = `Please upload a valid file type (${props.accept})`
    return
  }

  // Validate file size
  const fileSizeMB = file.size / (1024 * 1024)
  if (fileSizeMB > props.maxSize) {
    uploadError.value = `File size must be less than ${props.maxSize}MB`
    return
  }

  // Start upload
  uploading.value = true
  uploadProgress.value = 0

  // Simulate progress (real progress tracking can be added with XMLHttpRequest)
  const progressInterval = setInterval(() => {
    if (uploadProgress.value < 90) {
      uploadProgress.value += 10
    }
  }, 200)

  try {
    const result = await uploadDocument(props.documentType, file, user.value.email)
    
    clearInterval(progressInterval)
    uploadProgress.value = 100

    if (result.success) {
      uploadedFile.value = {
        name: file.name,
        size: file.size,
        type: file.type,
        url: result.url,
        path: result.path
      }
      
      emit('update:modelValue', uploadedFile.value)
      emit('upload-success', result)
    } else {
      throw new Error(result.error || 'Upload failed')
    }
  } catch (error) {
    clearInterval(progressInterval)
    uploadError.value = error.message || 'Failed to upload file'
    emit('upload-error', error)
  } finally {
    uploading.value = false
    setTimeout(() => {
      uploadProgress.value = 0
    }, 1000)
  }
}

/**
 * Delete uploaded file
 */
const handleDelete = async () => {
  if (!confirm('Are you sure you want to delete this file?')) {
    return
  }

  deleting.value = true
  uploadError.value = null

  try {
    const result = await deleteDocument(uploadedFile.value.path)
    
    if (result.success) {
      uploadedFile.value = null
      emit('update:modelValue', null)
      
      // Reset file input
      if (fileInput.value) {
        fileInput.value.value = ''
      }
    } else {
      throw new Error(result.error || 'Delete failed')
    }
  } catch (error) {
    uploadError.value = error.message || 'Failed to delete file'
  } finally {
    deleting.value = false
  }
}

/**
 * Check if file is an image
 */
const isImage = (filename) => {
  return /\.(jpg|jpeg|png|gif)$/i.test(filename)
}

/**
 * Format file size for display
 */
const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}
</script>
