# School Website Application - Technical Documentation

## Overview

This project is a school website for Nishkalanka Mata English School featuring an integrated admission application system. It's built with Nuxt.js and uses Supabase for backend services including authentication, database, and file storage.

## Architecture

The application follows a client-server architecture with:

- **Frontend**: Vue.js/Nuxt.js components
- **Backend**: Nuxt.js server routes (API endpoints)
- **Database & Authentication**: Supabase
- **Storage**: Supabase Storage
- **Payment Processing**: Integration with Razorpay (KYC yet to be done, currntly Payment done with QR and confriation sharing payment screenshot)

## Application Flow

### User Authentication Flow

1. Users can authenticate using Google OAuth (via Supabase Auth)
2. When signed in, user sessions persist in local storage
3. Auth state changes are monitored through Supabase's `onAuthStateChange` event
4. After authentication, users are redirected back to the admission form

### Admission Application Flow

1. **Initial Status Check**:
   - System verifies if the user already has an application (new/draft/submitted)
   - API endpoint: `/api/check-admission`

2. **Form Completion**:
   - Users fill a multi-step form with personal and academic details
   - Form status is saved automatically at intervals as drafts
   - API endpoint: `/api/application-draft`

3. **Document Upload**:
   - Users upload required documents (marksheets, certificates, photos)
   - Documents are stored in Supabase Storage with a structured path format:
     `{sanitizedEmail}/{documentType}/{uuid}-{originalName}`
   - API endpoint: `/api/upload-document`

4. **Application Submission**:
   - Once complete, the application is submitted
   - System generates a unique reference number in format `NM{year}{random6digits}`
   - Submission status is updated in database
   - API endpoint: `/api/application-submit`

5. **Payment Processing**:
   - Users can make payments for the application
   - Option to upload payment proof
   - API endpoint: `/api/upload-payment-proof`

6. **Application Viewing & Printing**:
   - Submitted applications can be viewed and printed
   - Print service generates formatted HTML for printing
   - API endpoint: `/api/view-application`

### Data Flow

```
User → Auth → Form Input → Document Upload → Submission → Payment → Confirmation
     ↑                                              ↓
     └──────────────────── Database ─────────────────
```

## Key Components

### Frontend Components

- **`components/admission/layout/FormContainer.vue`**: Main admission form container
- **`components/admission/DocumentUploadForm.vue`**: Handles document uploads
- **`components/admission/UpiPayment.vue`**: Payment integration
- **`components/admission/composables/usePrintService.js`**: Printing service for applications

### Backend API Endpoints

- **`server/api/application-draft.post.js`**: Save and load draft applications
- **`server/api/application-submit.post.js`**: Submit completed applications
- **`server/api/check-admission.post.js`**: Check admission status for an email
- **`server/api/upload-document.post.js`**: Upload application documents
- **`server/api/upload-payment-proof.post.js`**: Upload payment confirmation
- **`server/api/view-application.post.js`**: Retrieve submitted application data

### Composables

- **`composables/useSupabase.js`**: Supabase client integration
- **`components/admission/composables/useFormSubmission.js`**: Form submission logic
- **`components/admission/composables/usePrintService.js`**: Application printing functionality

## Database Schema

### Main Tables

1. **admissions**:
   - id, email, form_data, is_submitted, created_at, updated_at, submitted_at, reference_number, payment_id

2. **admission_payments**:
   - payment_id, details of payment

## Setup Instructions

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start
```

## Environment Configuration

Required environment variables:
- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_ANON_KEY`: Public API key for Supabase
- `SUPABASE_SERVICE_KEY`: Service role key for admin operations
- `RAZORPAY_KEY_ID`: Razorpay API key ID

## Security Considerations

- Authentication is managed through Supabase Auth
- Server-side validation for all form submissions
- Document uploads are tied to authenticated user emails
- Sensitive operations use server-side APIs with service keys
