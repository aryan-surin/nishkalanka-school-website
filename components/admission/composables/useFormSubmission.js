export function useFormSubmission(formData, isSubmitting, errors, formSubmitted, referenceNumber, emit) {
  // Generate reference number
  const generateReferenceNumber = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(10000 + Math.random() * 90000);
    return `${year}-${random}`;
  };

  // Submit form
  const submitForm = async () => {
    try {
      isSubmitting.value = true;
      
      // Save as submitted
      const response = await $fetch('/api/application-submit', {
        method: 'POST',
        body: {
          email: formData.email,
          formData
        }
      });
      
      // Generate a reference number
      referenceNumber.value = generateReferenceNumber();
      
      // Create a submission summary for easy retrieval later
      const submissionSummary = {
        reference: referenceNumber.value,
        email: formData.email,
        fullName: formData.fullName,
        submittedAt: new Date().toISOString()
      };
      
      // Store submission details in localStorage for easier retrieval
      localStorage.setItem('lastSubmission', JSON.stringify(submissionSummary));
      
      // Show success message
      formSubmitted.value = true;
      isSubmitting.value = false;
      
      // Emit event to parent about submission completion
      emit('submission-complete', {
        success: true,
        referenceNumber: referenceNumber.value
      });
      
      // Scroll to success message
      setTimeout(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: 'smooth'
        });
      }, 100);
      
    } catch (error) {
      console.error('Error submitting application:', error);
      isSubmitting.value = false;
      
      // Show error message
      errors.value = { 
        submission: 'Failed to submit application. Please try again or contact support.'
      };
      
      emit('submission-failed', { error: error.message });
    }
  };

  return {
    submitForm,
    generateReferenceNumber
  };
}
