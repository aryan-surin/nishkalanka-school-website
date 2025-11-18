<!--
  Signature Pad Component
  
  Purpose: Canvas-based signature capture with upload to Supabase
  
  Props:
  - label: Signature label (e.g., "Parent's Signature")
  - signatureType: Type key ("parent_signature" or "student_signature")
  - required: Whether signature is required
  
  Features:
  - Canvas-based drawing
  - Clear signature option
  - Export as PNG
  - Upload to Supabase Storage
  - Preview uploaded signature
  
  Dependencies:
  - useDocumentUpload composable
  - useAuth composable
-->

<template>
  <div class="border-2 border-gray-300 rounded-lg p-4">
    <!-- Label -->
    <div class="flex items-center justify-between mb-3">
      <label class="block text-sm font-semibold text-gray-700">
        {{ label }}
        <span v-if="required" class="text-red-500">*</span>
      </label>
      
      <span v-if="signatureUrl" class="text-xs text-green-600 font-medium">
        ✓ Signed
      </span>
    </div>

    <!-- Canvas Area -->
    <div v-if="!signatureUrl" class="relative">
      <canvas
        ref="canvasRef"
        @mousedown="startDrawing"
        @mousemove="draw"
        @mouseup="stopDrawing"
        @mouseleave="stopDrawing"
        @touchstart.prevent="startDrawing"
        @touchmove.prevent="draw"
        @touchend.prevent="stopDrawing"
        class="border-2 border-dashed border-gray-300 rounded-lg cursor-crosshair w-full bg-white"
        :width="canvasWidth"
        :height="canvasHeight"
      ></canvas>

      <div class="absolute top-2 right-2 text-xs text-gray-400 pointer-events-none">
        Sign here
      </div>
    </div>

    <!-- Preview Area -->
    <div v-else class="relative">
      <img :src="signatureUrl" alt="Signature" class="border-2 border-gray-300 rounded-lg w-full bg-white"/>
    </div>

    <!-- Action Buttons -->
    <div class="flex gap-2 mt-3">
      <button
        v-if="!signatureUrl"
        @click="clearCanvas"
        :disabled="!hasDrawn || uploading"
        class="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Clear
      </button>

      <button
        v-if="!signatureUrl"
        @click="saveSignature"
        :disabled="!hasDrawn || uploading"
        class="flex-1 px-4 py-2 bg-primary hover:bg-blue-700 text-white rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ uploading ? 'Saving...' : 'Save Signature' }}
      </button>

      <button
        v-else
        @click="removeSignature"
        :disabled="deleting"
        class="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition disabled:opacity-50"
      >
        {{ deleting ? 'Removing...' : 'Remove Signature' }}
      </button>
    </div>

    <!-- Error Message -->
    <div v-if="error" class="mt-2 text-sm text-red-600">
      {{ error }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  signatureType: {
    type: String,
    required: true,
    validator: (value) => ['parent_signature', 'student_signature'].includes(value)
  },
  required: {
    type: Boolean,
    default: false
  },
  modelValue: {
    type: String,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'signature-saved', 'signature-error'])

const { uploadSignature, deleteDocument } = useDocumentUpload()
const { user } = useAuth()

// Canvas setup
const canvasRef = ref(null)
const canvasWidth = ref(600)
const canvasHeight = ref(200)
let ctx = null

// State
const isDrawing = ref(false)
const hasDrawn = ref(false)
const uploading = ref(false)
const deleting = ref(false)
const error = ref(null)
const signatureUrl = ref(props.modelValue)

// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  signatureUrl.value = newValue
})

/**
 * Initialize canvas on mount
 */
onMounted(() => {
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d')
    ctx.strokeStyle = '#000000'
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    // Set responsive canvas size
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
  }
})

/**
 * Resize canvas to fit container
 */
const resizeCanvas = () => {
  if (!canvasRef.value) return
  
  const container = canvasRef.value.parentElement
  canvasWidth.value = Math.min(container.clientWidth, 600)
  canvasHeight.value = 200
}

/**
 * Get mouse/touch coordinates
 */
const getCoordinates = (event) => {
  const rect = canvasRef.value.getBoundingClientRect()
  
  if (event.touches) {
    return {
      x: event.touches[0].clientX - rect.left,
      y: event.touches[0].clientY - rect.top
    }
  }
  
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  }
}

/**
 * Start drawing
 */
const startDrawing = (event) => {
  isDrawing.value = true
  hasDrawn.value = true
  error.value = null
  
  const coords = getCoordinates(event)
  ctx.beginPath()
  ctx.moveTo(coords.x, coords.y)
}

/**
 * Draw on canvas
 */
const draw = (event) => {
  if (!isDrawing.value) return
  
  const coords = getCoordinates(event)
  ctx.lineTo(coords.x, coords.y)
  ctx.stroke()
}

/**
 * Stop drawing
 */
const stopDrawing = () => {
  if (isDrawing.value) {
    ctx.closePath()
    isDrawing.value = false
  }
}

/**
 * Clear canvas
 */
const clearCanvas = () => {
  if (ctx && canvasRef.value) {
    ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
    hasDrawn.value = false
    error.value = null
  }
}

/**
 * Convert canvas to blob
 */
const canvasToBlob = () => {
  return new Promise((resolve, reject) => {
    canvasRef.value.toBlob((blob) => {
      if (blob) {
        resolve(blob)
      } else {
        reject(new Error('Failed to convert canvas to blob'))
      }
    }, 'image/png')
  })
}

/**
 * Save signature to Supabase
 */
const saveSignature = async () => {
  if (!hasDrawn.value) {
    error.value = 'Please draw your signature first'
    return
  }

  uploading.value = true
  error.value = null

  try {
    // Convert canvas to blob
    const blob = await canvasToBlob()
    
    // Create file from blob
    const file = new File([blob], `${props.signatureType}.png`, { type: 'image/png' })
    
    // Upload to Supabase
    const result = await uploadSignature(props.signatureType, file, user.value.email)
    
    if (result.success) {
      signatureUrl.value = result.url
      emit('update:modelValue', result.url)
      emit('signature-saved', { url: result.url, path: result.path })
    } else {
      throw new Error(result.error || 'Failed to save signature')
    }
  } catch (err) {
    error.value = err.message || 'Failed to save signature'
    emit('signature-error', err)
  } finally {
    uploading.value = false
  }
}

/**
 * Remove signature
 */
const removeSignature = async () => {
  if (!confirm('Are you sure you want to remove this signature?')) {
    return
  }

  deleting.value = true
  error.value = null

  try {
    // Extract path from URL (assuming URL format: https://...supabase.co/storage/v1/object/public/bucket/path)
    const urlParts = signatureUrl.value.split('/admission-documents/')
    const path = urlParts[1]
    
    const result = await deleteDocument(path)
    
    if (result.success) {
      signatureUrl.value = null
      emit('update:modelValue', null)
      
      // Clear canvas for new signature
      clearCanvas()
    } else {
      throw new Error(result.error || 'Failed to remove signature')
    }
  } catch (err) {
    error.value = err.message || 'Failed to remove signature'
  } finally {
    deleting.value = false
  }
}
</script>

<style scoped>
canvas {
  touch-action: none;
}
</style>
