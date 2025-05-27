import { computed } from 'vue';

export function useFormValidation(formData, currentStep, documentsValid) {
  // Helper to check if a value is present and not empty after trimming (if string)
  const isFieldValid = (value) => {
    if (typeof value === 'string') {
      return value.trim() !== '';
    }
    return !!value; // For non-string types, just check truthiness (e.g., boolean, selected value)
  };

  // Form validation logic
  const isStepValid = computed(() => {
    if (currentStep.value === 0) return true; // Confirmation step
    
    if (currentStep.value === 1) {
      // Student info validation
      return (
        isFieldValid(formData.fullName) &&
        isFieldValid(formData.dob) &&
        isFieldValid(formData.gender) &&
        isFieldValid(formData.category) &&
        isFieldValid(formData.religion) &&
        isFieldValid(formData.aadharNo) &&
        isFieldValid(formData.studentMobile) &&
        isFieldValid(formData.academicQualification) &&
        isFieldValid(formData.passingYear) &&
        isFieldValid(formData.subjectStream) &&
        isFieldValid(formData.prevSchool)
      );
    }
    
    if (currentStep.value === 2) {
      // Parent info validation
      return (
        isFieldValid(formData.fatherName) &&
        isFieldValid(formData.fatherOccupation) &&
        isFieldValid(formData.motherName) &&
        isFieldValid(formData.motherOccupation) &&
        isFieldValid(formData.annualIncome) &&
        isFieldValid(formData.parentMobile) &&
        isFieldValid(formData.email) && // Add email validation if needed, e.g., regex
        isFieldValid(formData.address)
      );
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
