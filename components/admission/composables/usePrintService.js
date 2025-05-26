export function usePrintService(formData, referenceNumber) {
  // Method for printing the application
  const printApplication = () => {
    // Create a print-friendly version
    const printWindow = window.open('', '_blank');
    
    if (!printWindow) {
      alert('Please allow pop-ups to print your application');
      return;
    }
    
    // Create formatted HTML content for printing
    let printContent = `
      <html>
      <head>
        <title>Admission Application - ${formData.fullName}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; padding: 20px; }
          h1 { color: #1a56db; text-align: center; }
          .header { text-align: center; margin-bottom: 30px; }
          .section { margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #eee; }
          .section-title { font-size: 18px; font-weight: bold; color: #1a56db; margin-bottom: 10px; }
          .field { margin-bottom: 10px; }
          .label { font-weight: bold; display: inline-block; min-width: 200px; }
          .ref-number { text-align: center; font-size: 16px; margin: 20px 0; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Admission Application</h1>
          <p class="ref-number">Reference Number: #${referenceNumber.value}</p>
          <p>Submitted on: ${new Date().toLocaleDateString()}</p>
        </div>
        
        <div class="section">
          <div class="section-title">Student Information</div>
          <div class="field"><span class="label">Full Name:</span> ${formData.fullName || 'Not provided'}</div>
          <div class="field"><span class="label">Date of Birth:</span> ${formData.dob || 'Not provided'}</div>
          <div class="field"><span class="label">Gender:</span> ${formData.gender || 'Not provided'}</div>
          <div class="field"><span class="label">Category:</span> ${formData.category || 'Not provided'}</div>
          <div class="field"><span class="label">Religion:</span> ${formData.religion || 'Not provided'}</div>
          <div class="field"><span class="label">Aadhar Number:</span> ${formData.aadharNo || 'Not provided'}</div>
          <div class="field"><span class="label">Mobile:</span> ${formData.studentMobile || 'Not provided'}</div>
        </div>
        
        <div class="section">
          <div class="section-title">Parent Information</div>
          <div class="field"><span class="label">Father's Name:</span> ${formData.fatherName || 'Not provided'}</div>
          <div class="field"><span class="label">Father's Occupation:</span> ${formData.fatherOccupation || 'Not provided'}</div>
          <div class="field"><span class="label">Mother's Name:</span> ${formData.motherName || 'Not provided'}</div>
          <div class="field"><span class="label">Mother's Occupation:</span> ${formData.motherOccupation || 'Not provided'}</div>
          <div class="field"><span class="label">Annual Income:</span> ${formData.annualIncome || 'Not provided'}</div>
          <div class="field"><span class="label">Parent Mobile:</span> ${formData.parentMobile || 'Not provided'}</div>
          <div class="field"><span class="label">Address:</span> ${formData.address || 'Not provided'}</div>
        </div>
        
        <div class="section">
          <div class="section-title">Documents Submitted</div>
          ${getDocumentsListForPrint()}
        </div>
        
        <div class="section">
          <div class="section-title">Additional Information</div>
          <div class="field"><span class="label">Comments:</span> ${formData.comments || 'None'}</div>
          <div class="field"><span class="label">Declaration:</span> ${formData.declaration ? 'Accepted' : 'Not accepted'}</div>
        </div>
      </body>
      </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // Wait for content to load then print
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  // Helper function to generate document list for printing
  const getDocumentsListForPrint = () => {
    if (!formData.documents) return '<div>No documents submitted</div>';
    
    let documentsList = '';
    Object.keys(formData.documents).forEach(docType => {
      if (formData.documents[docType]) {
        const doc = formData.documents[docType];
        const docName = doc.name || 'Document';
        documentsList += `<div class="field"><span class="label">${getDocumentDisplayName(docType)}:</span> ${docName} (Uploaded)</div>`;
      }
    });
    
    return documentsList || '<div>No documents submitted</div>';
  };

  // Helper function to get display name for document types
  const getDocumentDisplayName = (docType) => {
    const displayNames = {
      markSheet: 'Mark Sheet',
      admitCard: 'Admit Card',
      registrationCert: 'Registration Certificate',
      incomeCert: 'Income Certificate',
      casteCert: 'Caste Certificate',
      aadharCard: 'Aadhar Card',
      bankPassbook: 'Bank Passbook',
      photo: 'Passport Photo'
    };
    
    return displayNames[docType] || docType;
  };

  return {
    printApplication
  };
}
