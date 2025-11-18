/**
 * API Endpoint: Send Admission Confirmation Email to Applicant
 * 
 * Sends a confirmation email to the applicant after successful submission
 * Includes form number, submission details, and next steps
 * 
 * @method POST
 * @body {Object} payload - Email data
 * @body {string} payload.to - Recipient email
 * @body {string} payload.formNumber - Application form number
 * @body {string} payload.studentName - Student's name
 * @body {string} payload.className - Class applied for
 * @body {string} payload.submittedAt - Submission timestamp
 * 
 * @returns {Object} Success/failure response
 */

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { to, formNumber, studentName, className, submittedAt } = body

    // Validate required fields
    if (!to || !formNumber || !studentName || !className) {
      throw createError({
        statusCode: 400,
        message: 'Missing required fields: to, formNumber, studentName, className'
      })
    }

    const config = useRuntimeConfig()
    const resendApiKey = config.resendApiKey

    // If Resend API key not configured, log and return success (dev mode)
    if (!resendApiKey) {
      console.log('⚠️ Resend API key not configured. Email would be sent to:', to)
      console.log('📧 Email content:', { formNumber, studentName, className, submittedAt })
      
      return {
        success: true,
        message: 'Email sending skipped (no API key configured)',
        devMode: true
      }
    }

    // Format submission date
    const submissionDate = new Date(submittedAt).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })

    // Email HTML template
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Application Confirmation</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f4f4f4;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 20px auto;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .header {
      background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
      color: white;
      padding: 30px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }
    .content {
      padding: 30px 20px;
    }
    .success-icon {
      text-align: center;
      margin-bottom: 20px;
    }
    .success-icon svg {
      width: 60px;
      height: 60px;
      fill: #10b981;
    }
    .form-number {
      background: #eff6ff;
      border: 2px solid #1e40af;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
      margin: 20px 0;
    }
    .form-number p {
      margin: 0 0 8px 0;
      color: #6b7280;
      font-size: 14px;
    }
    .form-number h2 {
      margin: 0;
      color: #1e40af;
      font-size: 32px;
      letter-spacing: 2px;
      font-weight: bold;
    }
    .details {
      background: #f9fafb;
      border-radius: 8px;
      padding: 20px;
      margin: 20px 0;
    }
    .details-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid #e5e7eb;
    }
    .details-row:last-child {
      border-bottom: none;
    }
    .details-label {
      color: #6b7280;
      font-size: 14px;
    }
    .details-value {
      color: #111827;
      font-weight: 600;
      font-size: 14px;
    }
    .next-steps {
      margin: 30px 0;
    }
    .next-steps h3 {
      color: #111827;
      font-size: 18px;
      margin-bottom: 15px;
    }
    .step {
      display: flex;
      gap: 15px;
      margin-bottom: 15px;
    }
    .step-number {
      background: #1e40af;
      color: white;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      flex-shrink: 0;
    }
    .step-content h4 {
      margin: 0 0 5px 0;
      color: #111827;
      font-size: 16px;
    }
    .step-content p {
      margin: 0;
      color: #6b7280;
      font-size: 14px;
    }
    .note {
      background: #fef3c7;
      border-left: 4px solid #f59e0b;
      padding: 15px;
      margin: 20px 0;
      border-radius: 4px;
    }
    .note p {
      margin: 0;
      color: #92400e;
      font-size: 14px;
    }
    .footer {
      background: #f9fafb;
      padding: 20px;
      text-align: center;
      color: #6b7280;
      font-size: 12px;
    }
    .footer p {
      margin: 5px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✓ Application Submitted Successfully</h1>
    </div>
    
    <div class="content">
      <div class="success-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      </div>
      
      <p style="text-align: center; color: #111827; font-size: 18px; margin-bottom: 20px;">
        Dear Parent/Guardian,
      </p>
      
      <p style="color: #4b5563; margin-bottom: 20px;">
        Thank you for submitting the admission application for <strong>${studentName}</strong> to 
        <strong>Nishkalanka Mata English School</strong> for Academic Year 2026.
      </p>
      
      <div class="form-number">
        <p>Your Application Form Number</p>
        <h2>${formNumber}</h2>
        <p style="margin-top: 8px; font-size: 12px;">Please save this number for future reference</p>
      </div>
      
      <div class="details">
        <div class="details-row">
          <span class="details-label">Student Name</span>
          <span class="details-value">${studentName}</span>
        </div>
        <div class="details-row">
          <span class="details-label">Class Applied For</span>
          <span class="details-value">${className}</span>
        </div>
        <div class="details-row">
          <span class="details-label">Submitted On</span>
          <span class="details-value">${submissionDate}</span>
        </div>
      </div>
      
      <div class="next-steps">
        <h3>What Happens Next?</h3>
        
        <div class="step">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>Application Review</h4>
            <p>Our admission team will review your application and documents</p>
          </div>
        </div>
        
        <div class="step">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>Document Verification</h4>
            <p>We will verify all submitted documents for authenticity</p>
          </div>
        </div>
        
        <div class="step">
          <div class="step-number">3</div>
          <div class="step-content">
            <h4>Admission Decision</h4>
            <p>You will receive an email/SMS about the admission status within 7-10 working days</p>
          </div>
        </div>
      </div>
      
      <div class="note">
        <p><strong>⚠️ Important:</strong> Please keep your original documents ready. You may be asked to submit them during the admission process.</p>
      </div>
      
      <p style="color: #4b5563; margin-top: 30px;">
        If you have any questions, please contact our admission office at:
      </p>
      <p style="color: #111827; margin: 10px 0;">
        📞 Phone: +91-XXXXXXXXXX<br>
        📧 Email: admissions@nishkalankaschool.edu.in
      </p>
    </div>
    
    <div class="footer">
      <p><strong>Nishkalanka Mata English School</strong></p>
      <p>Academic Year 2026 Admissions</p>
      <p style="margin-top: 15px;">This is an automated email. Please do not reply.</p>
    </div>
  </div>
</body>
</html>
    `

    // Send email via Resend API
    const response = await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: {
        from: 'Nishkalanka Mata English School <onboarding@resend.dev>',
        to: [to],
        subject: `Application Submitted - ${formNumber} | Nishkalanka Mata English School`,
        html: htmlContent
      }
    })

    console.log('✅ Confirmation email sent to:', to)
    
    return {
      success: true,
      message: 'Confirmation email sent successfully',
      emailId: response.id
    }

  } catch (error) {
    console.error('❌ Error sending confirmation email:', error)
    
    // Don't fail the submission if email fails
    return {
      success: false,
      message: error.message || 'Failed to send confirmation email',
      error: error.toString()
    }
  }
})
