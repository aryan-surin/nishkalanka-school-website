/**
 * API Endpoint: Send Admin Notification for New Application
 * 
 * Notifies admin team when a new admission application is submitted
 * Includes applicant details and quick action links
 * 
 * @method POST
 * @body {Object} payload - Notification data
 * @body {string} payload.formNumber - Application form number
 * @body {string} payload.studentName - Student's name
 * @body {string} payload.className - Class applied for
 * @body {string} payload.parentEmail - Parent's email
 * @body {string} payload.mobileNumber - Contact number
 * @body {string} payload.submittedAt - Submission timestamp
 * @body {string} payload.applicationId - Database record ID
 * 
 * @returns {Object} Success/failure response
 */

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { 
      formNumber, 
      studentName, 
      className, 
      parentEmail, 
      mobileNumber, 
      submittedAt,
      applicationId 
    } = body

    // Validate required fields
    if (!formNumber || !studentName || !className || !parentEmail) {
      throw createError({
        statusCode: 400,
        message: 'Missing required fields'
      })
    }

    const config = useRuntimeConfig()
    const resendApiKey = config.resendApiKey
    const adminEmail = config.adminEmail || 'admin@nishkalankaschool.edu.in'

    // If Resend API key not configured, log and return success (dev mode)
    if (!resendApiKey) {
      console.log('⚠️ Resend API key not configured. Admin notification would be sent to:', adminEmail)
      console.log('📧 Admin notification content:', { formNumber, studentName, className })
      
      return {
        success: true,
        message: 'Admin notification skipped (no API key configured)',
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

    // Email HTML template for admin
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Application Submitted</title>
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
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      color: white;
      padding: 30px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }
    .badge {
      display: inline-block;
      background: rgba(255,255,255,0.2);
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 12px;
      margin-top: 10px;
      font-weight: 600;
    }
    .content {
      padding: 30px 20px;
    }
    .alert {
      background: #fef3c7;
      border-left: 4px solid #f59e0b;
      padding: 15px;
      margin-bottom: 20px;
      border-radius: 4px;
    }
    .alert p {
      margin: 0;
      color: #92400e;
      font-size: 14px;
      font-weight: 600;
    }
    .form-number {
      background: #f3f4f6;
      border: 2px dashed #7c3aed;
      border-radius: 8px;
      padding: 15px;
      text-align: center;
      margin: 20px 0;
    }
    .form-number p {
      margin: 0 0 5px 0;
      color: #6b7280;
      font-size: 12px;
    }
    .form-number h2 {
      margin: 0;
      color: #7c3aed;
      font-size: 28px;
      letter-spacing: 2px;
      font-weight: bold;
    }
    .details-table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    .details-table tr {
      border-bottom: 1px solid #e5e7eb;
    }
    .details-table td {
      padding: 12px 8px;
      font-size: 14px;
    }
    .details-table td:first-child {
      color: #6b7280;
      width: 40%;
      font-weight: 500;
    }
    .details-table td:last-child {
      color: #111827;
      font-weight: 600;
    }
    .actions {
      background: #f9fafb;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
    }
    .actions h3 {
      margin: 0 0 15px 0;
      color: #111827;
      font-size: 16px;
    }
    .btn {
      display: inline-block;
      padding: 12px 24px;
      margin: 5px;
      background: #7c3aed;
      color: white;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 600;
      font-size: 14px;
      text-align: center;
    }
    .btn:hover {
      background: #6d28d9;
    }
    .btn-secondary {
      background: #6b7280;
    }
    .btn-secondary:hover {
      background: #4b5563;
    }
    .footer {
      background: #f9fafb;
      padding: 20px;
      text-align: center;
      color: #6b7280;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🔔 New Admission Application</h1>
      <div class="badge">REQUIRES REVIEW</div>
    </div>
    
    <div class="content">
      <div class="alert">
        <p>⚡ Action Required: A new application has been submitted and is pending review.</p>
      </div>
      
      <div class="form-number">
        <p>Application Form Number</p>
        <h2>${formNumber}</h2>
      </div>
      
      <table class="details-table">
        <tr>
          <td>Student Name</td>
          <td>${studentName}</td>
        </tr>
        <tr>
          <td>Class Applied For</td>
          <td>${className}</td>
        </tr>
        <tr>
          <td>Parent Email</td>
          <td>${parentEmail}</td>
        </tr>
        <tr>
          <td>Mobile Number</td>
          <td>${mobileNumber || 'Not provided'}</td>
        </tr>
        <tr>
          <td>Submitted On</td>
          <td>${submissionDate}</td>
        </tr>
        <tr>
          <td>Application ID</td>
          <td><code>${applicationId}</code></td>
        </tr>
      </table>
      
      <div class="actions">
        <h3>Quick Actions</h3>
        <a href="${config.public.appUrl}/admin/applications/${applicationId}" class="btn">
          📋 View Full Application
        </a>
        <a href="${config.public.appUrl}/admin/applications" class="btn btn-secondary">
          📊 All Applications
        </a>
      </div>
      
      <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
        <strong>Next Steps:</strong><br>
        1. Review the application and uploaded documents<br>
        2. Verify document authenticity<br>
        3. Contact the applicant if additional information is needed<br>
        4. Update the application status accordingly
      </p>
    </div>
    
    <div class="footer">
      <p><strong>Nishkalanka Mata English School</strong></p>
      <p>Admission Management System - Academic Year 2026</p>
      <p style="margin-top: 15px;">This is an automated notification.</p>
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
        from: 'Admissions System <onboarding@resend.dev>',
        to: [adminEmail],
        subject: `🔔 New Application: ${formNumber} - ${studentName} (${className})`,
        html: htmlContent
      }
    })

    console.log('✅ Admin notification sent to:', adminEmail)
    
    return {
      success: true,
      message: 'Admin notification sent successfully',
      emailId: response.id
    }

  } catch (error) {
    console.error('❌ Error sending admin notification:', error)
    
    // Don't fail the submission if email fails
    return {
      success: false,
      message: error.message || 'Failed to send admin notification',
      error: error.toString()
    }
  }
})
