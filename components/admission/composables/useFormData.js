import { reactive, ref } from 'vue';

export function useFormData(initialEmail, emit) {
  const autosaveTimeout = ref(null);
  const lastSaveTime = ref(null);
  
  // Form data store
  const formData = reactive({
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
    email: initialEmail || '',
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
  });

  // Update form data
  const updateFormData = (field, value) => {
    if (field.includes('.')) {
      // Handle nested objects like documents.markSheet
      const [object, key] = field.split('.');
      formData[object][key] = value;
    } else {
      formData[field] = value;
    }
    
    // Trigger autosave when data changes
    triggerAutosave();
  };

  // Autosave functionality
  const triggerAutosave = () => {
    // Cancel any existing timeout
    if (autosaveTimeout.value) {
      clearTimeout(autosaveTimeout.value);
    }
    
    // Set new timeout (delay autosave by 2 seconds after last change)
    autosaveTimeout.value = setTimeout(() => {
      saveFormData();
    }, 2000);
  };

  // Save form data
  const saveFormData = async () => {
    try {
      // Get current time
      lastSaveTime.value = new Date();
      
      // Emit form data for parent to handle saving
      emit('form-updated', formData);
    } catch (error) {
      console.error('Error in autosave:', error);
      emit('saving-status', 'Error saving your progress', true);
    }
  };

  return {
    formData,
    updateFormData,
    triggerAutosave,
    lastSaveTime
  };
}
