export function useFormDraft(formData) {
  // Extract form data from draft and populate the form
  const populateFormFromDraft = (draftData) => {
    console.log('Populating form from draft data:', draftData);
    
    // The actual form data might be nested in the form_data property
    const sourceData = draftData.form_data || draftData;
    
    // Merge draft data into form data
    Object.keys(sourceData).forEach(key => {
      if (key in formData) {
        if (key === 'documents') {
          // Special handling for documents to ensure URLs are properly maintained
          console.log('Found document references in draft:', sourceData.documents);
          
          // Initialize documents object if it doesn't exist
          if (!formData.documents) {
            formData.documents = {};
          }
          
          // Copy each document reference while preserving URL and metadata
          Object.keys(sourceData.documents).forEach(docType => {
            if (sourceData.documents[docType] && 
                (sourceData.documents[docType].url || sourceData.documents[docType].storagePath)) {
              formData.documents[docType] = {
                ...sourceData.documents[docType],
                // Ensure these critical fields are present with proper types
                name: sourceData.documents[docType].name || sourceData.documents[docType].originalName || 'Document',
                url: sourceData.documents[docType].url,
                storagePath: sourceData.documents[docType].storagePath || sourceData.documents[docType].fileName,
                size: parseInt(sourceData.documents[docType].size) || 0,
                type: sourceData.documents[docType].type || determineContentType(sourceData.documents[docType].url),
                uploadedAt: sourceData.documents[docType].uploadedAt || new Date().toISOString()
              };
              console.log(`Restored document reference for ${docType}:`, formData.documents[docType]);
            }
          });
        } else {
          formData[key] = sourceData[key];
          console.log(`Set ${key} to ${sourceData[key]}`);
        }
      }
    });
  };

  // Helper function to determine content type from URL
  const determineContentType = (url) => {
    if (!url) return 'application/octet-stream';
    
    if (url.toLowerCase().endsWith('.pdf')) {
      return 'application/pdf';
    } else if (url.toLowerCase().match(/\.(jpe?g)$/i)) {
      return 'image/jpeg';
    } else if (url.toLowerCase().endsWith('.png')) {
      return 'image/png';
    }
    
    return 'application/octet-stream';
  };

  return {
    populateFormFromDraft
  };
}
