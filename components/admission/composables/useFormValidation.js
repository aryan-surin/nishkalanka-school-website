import { computed } from 'vue';

export function useFormValidation(formData, currentStep, documentsValid) {
  // Form validation logic
  const isStepValid = computed(() => {
    if (currentStep.value === 0) return true; // Confirmation step
    
    if (currentStep.value === 1) {
      // Student info validation
      return formData.fullName && formData.dob && formData.gender;
    }
    
    if (currentStep.value === 2) {
      // Parent info validation
      return formData.fatherName && formData.motherName && formData.address;
    }
    
    if (currentStep.value === 3) {
      // Document upload validation - use the validation state from the component
      return documentsValid.value;
    }
    
    if (currentStep.value === 4) {
      // Additional info - check declaration
      return formData.declaration;
    }
    
    return false;
  });

  // Update validation status from children
  const updateValidationStatus = (isValid) => {
    if (currentStep.value === 3) {
      documentsValid.value = isValid;
    }
  };

  return {
    isStepValid,
    updateValidationStatus
  };
}
