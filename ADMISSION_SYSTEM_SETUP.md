# 🎓 Nishkalanka School Admission System - Complete Setup Guide

**Academic Year:** 2026  
**Classes:** Nursery to Class IX  
**Date:** November 16, 2025

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Database Schema Setup](#database-schema-setup)
3. [Storage Configuration](#storage-configuration)
4. [Google OAuth Setup](#google-oauth-setup)
5. [Form Field Specifications](#form-field-specifications)
6. [Document Requirements](#document-requirements)
7. [Next Steps](#next-steps)

---

## 🎯 Overview

This admission system is built with:
- **Frontend:** Nuxt 3 + Vue 3 + Tailwind CSS
- **Backend:** Supabase (PostgreSQL + Auth + Storage)
- **Authentication:** Google OAuth (Sign in with Google)
- **Features:** 
  - Auto-save drafts
  - Document upload with verification
  - Multi-step form wizard
  - Admin review dashboard

---

## 🗄️ Database Schema Setup

### Step 1: Run SQL in Supabase Dashboard

1. **Open Supabase Dashboard:** https://supabase.com/dashboard
2. Navigate to: **SQL Editor**
3. Click: **New Query**
4. Copy and paste the complete SQL schema (provided separately)
5. Click: **Run**

### Schema Overview

#### 📊 Table Structure

**1. `applications` Table** (Main Form Data)
- Stores all form fields in a single table for simplicity
- One record per student per academic year
- Auto-generates unique form number (e.g., `NMS2026001234`)

**Fields:**
```
System Fields:
├── id (UUID, Primary Key)
├── user_id (Links to Google Auth)
├── email
├── form_number (Auto-generated)
├── admission_for_class (Nursery/Class I-IX)
├── academic_year (2026)

Student Details:
├── student_name
├── date_of_birth
├── place_of_birth

Parent Details:
├── father_name, father_religion, father_occupation, father_nationality
├── mother_name, mother_religion, mother_occupation, mother_nationality

Address & Contact:
├── local_guardian_name
├── local_residence (current address)
├── last_school_attended
├── permanent_address
├── caste
├── mobile_number

Digital Signatures:
├── parent_signature_url
├── student_signature_url

Status Tracking:
├── status (draft/submitted/under_review/approved/rejected/waitlisted)
├── created_at, updated_at, submitted_at
```

**2. `documents` Table** (File Uploads)
- Stores metadata for uploaded documents
- Actual files stored in Supabase Storage
- One record per document type per application

**Document Types:**
```
1. birth_certificate - Birth Certificate (Xerox Copy)
2. passport_photo - Passport Size Photo (2 copies)
3. transfer_certificate - Transfer Certificate (Original)
4. previous_marksheet - Mark Sheet of Previous Class
```

**Fields:**
```
├── id (UUID)
├── application_id (Links to applications table)
├── document_type (Enum: see above)
├── file_name
├── file_size
├── file_type (PDF/JPEG/PNG)
├── storage_path (Path in Supabase Storage)
├── storage_url (Public/Signed URL)
├── is_verified (For admin verification)
├── verified_by, verified_at, rejection_reason
├── uploaded_at
```

**3. `payments` Table** (Future Use)
- Ready for payment gateway integration
- Tracks payment status and transaction details
- Can be used with Razorpay/PhonePe/Paytm

**4. `admin_actions` Table** (Audit Log)
- Tracks all admin actions on applications
- Provides audit trail for compliance

### ⚙️ Automatic Features

#### 1. Auto-Generated Form Number
- Trigger: `generate_form_number()`
- Format: `NMS` + `YEAR` + `6-digit random number`
- Example: `NMS2026123456`
- Generated when application is created

#### 2. Auto-Update Timestamp
- Trigger: `update_updated_at()`
- Updates `updated_at` field on every change
- Helps track when form was last modified

#### 3. Row Level Security (RLS)
**Purpose:** Ensures users can only access their own data

**Policies Applied:**

**Applications:**
```sql
✓ Users can view their own applications
✓ Users can create new applications
✓ Users can update only DRAFT applications
✓ Cannot modify submitted applications
```

**Documents:**
```sql
✓ Users can view their own documents
✓ Users can upload documents to their applications
✓ Users can update documents in DRAFT applications
✓ Users can delete documents in DRAFT applications
```

**Why RLS is Important:**
- Prevents Student A from seeing Student B's application
- Even if they know the application ID
- Database-level security (can't be bypassed from frontend)

---

## 📁 Storage Configuration

### Step 2: Create Storage Bucket

**Location:** Supabase Dashboard → Storage

#### Create Bucket:
1. Click: **"New Bucket"**
2. **Name:** `admission-documents`
3. **Public:** ❌ NO (Keep private for security)
4. **File size limit:** 5 MB (recommended)
5. **Allowed MIME types:** 
   - `image/jpeg`
   - `image/png`
   - `application/pdf`
6. Click: **"Create Bucket"**

#### Add Storage Policies:

**Why:** Storage has separate RLS from database

Run this SQL in **SQL Editor**:

```sql
-- Allow users to upload to their own folder
CREATE POLICY "Users can upload own documents"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'admission-documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to view their own documents
CREATE POLICY "Users can view own documents"
ON storage.objects FOR SELECT
USING (
    bucket_id = 'admission-documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to update their own documents
CREATE POLICY "Users can update own documents"
ON storage.objects FOR UPDATE
USING (
    bucket_id = 'admission-documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to delete their own documents
CREATE POLICY "Users can delete own documents"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'admission-documents' AND
    auth.uid()::text = (storage.foldername(name))[1]
);
```

#### File Organization:
Files will be stored as:
```
admission-documents/
├── {user_id}/
│   ├── {application_id}/
│   │   ├── birth_certificate.pdf
│   │   ├── passport_photo.jpg
│   │   ├── transfer_certificate.pdf
│   │   └── previous_marksheet.pdf
```

**Benefits:**
- Automatic file isolation per user
- Easy to manage and backup
- Secure access control

---

## 🔐 Google OAuth Setup

### Step 3: Configure Google Sign-In

#### Part A: Google Cloud Console Setup

**1. Go to Google Cloud Console:**
- URL: https://console.cloud.google.com/

**2. Create/Select Project:**
- Click project dropdown (top left)
- Click: **"New Project"**
- Name: `Nishkalanka School Website`
- Click: **"Create"**

**3. Enable Google+ API:**
- Go to: **APIs & Services → Library**
- Search: "Google+ API"
- Click: **"Enable"**

**4. Create OAuth Credentials:**
- Go to: **APIs & Services → Credentials**
- Click: **"Create Credentials" → "OAuth client ID"**
- If prompted, configure consent screen:
  - User Type: **External**
  - App name: `Nishkalanka Mata English School`
  - User support email: `school.nishka@gmail.com`
  - Developer email: `school.nishka@gmail.com`
  - Add scopes: `email`, `profile`
  - Save

**5. Configure OAuth Client:**
- Application type: **Web application**
- Name: `School Admission Portal`

**Authorized JavaScript origins:**
```
http://localhost:3000
https://nishkalankamataenglish.school
https://www.nishkalankamataenglish.school
```

**Authorized redirect URIs:**
```
https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback
```

**Where to find YOUR-PROJECT-REF:**
- Go to Supabase Dashboard
- Project Settings → API
- Look for "Project URL"
- Example: `https://abcdefghijklmnop.supabase.co`
- Use: `abcdefghijklmnop`

**6. Copy Credentials:**
- **Client ID:** (looks like `123456789-abc.apps.googleusercontent.com`)
- **Client Secret:** (random string)

#### Part B: Supabase Configuration

**1. Go to Supabase Dashboard:**
- Navigate to: **Authentication → Providers**

**2. Enable Google:**
- Find: **Google**
- Toggle: **ON**

**3. Add Credentials:**
- **Client ID:** Paste from Google Cloud Console
- **Client Secret:** Paste from Google Cloud Console
- Click: **Save**

**4. Configure Site URL:**
- Go to: **Authentication → URL Configuration**
- **Site URL:** `https://nishkalankamataenglish.school`
- **Redirect URLs:** Add these:
  ```
  http://localhost:3000/auth/callback
  https://nishkalankamataenglish.school/auth/callback
  ```

**5. Test Configuration:**
- Status should show: ✅ **Enabled**
- Google icon should appear in auth providers

#### Security Notes:

**Important Environment Variables (.env):**
```bash
# Supabase Configuration
SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_KEY=your-service-role-key-here

# App Configuration
APP_URL=http://localhost:3000  # Production: https://yourdomain.com
```

**Where to find these:**
- Supabase Dashboard → Project Settings → API
- **Project URL** = `SUPABASE_URL`
- **anon/public** key = `SUPABASE_ANON_KEY`
- **service_role** key = `SUPABASE_SERVICE_KEY` (⚠️ Keep secret!)

---

## 📝 Form Field Specifications

### Complete Field Mapping

Based on your admission form PDF, here's the exact field structure:

#### Section 1: General Information
```javascript
{
  form_number: "NMS2026123456",        // Auto-generated
  admission_for_class: "Nursery",      // Dropdown options below
  academic_year: "2026"                // Default value
}
```

**Class Options:**
- Nursery
- Class I, Class II, Class III, Class IV, Class V
- Class VI, Class VII, Class VIII, Class IX

#### Section 2: Student Details
```javascript
{
  student_name: "JOHN DOE",            // Text input (uppercase)
  date_of_birth: "2023-01-15",        // Date picker
  place_of_birth: "Kolkata"           // Text input
}
```

**Validation:**
- Name: Required, min 2 characters, letters only
- DOB: Required, must meet age criteria
- Age for Nursery: 2 years 6 months minimum
- Place: Required, letters only

#### Section 3: Father's Details
```javascript
{
  father_name: "RAJESH DOE",           // Text input (uppercase)
  father_religion: "Hindu",            // Dropdown or text
  father_occupation: "Engineer",       // Text input
  father_nationality: "Indian"         // Default "Indian"
}
```

**Common Religions:** Hindu, Muslim, Christian, Sikh, Jain, Buddhist, Other

**Common Occupations:** Service, Business, Professional, Farmer, Other

#### Section 4: Mother's Details
```javascript
{
  mother_name: "PRIYA DOE",            // Text input (uppercase)
  mother_religion: "Hindu",            // Dropdown or text
  mother_occupation: "Teacher",        // Text input
  mother_nationality: "Indian"         // Default "Indian"
}
```

#### Section 5: Guardian & Address
```javascript
{
  local_guardian_name: "UNCLE NAME",            // Optional
  local_residence: "123 Park Street, Kolkata",  // Required (current address)
  last_school_attended: "ABC School",           // Optional for Nursery
  permanent_address: "456 Main Road, Delhi",    // Required
  caste: "General",                             // Dropdown
  mobile_number: "9876543210"                   // Required, 10 digits
}
```

**Caste Options:** General, OBC, SC, ST, Other

**Address Validation:**
- Local Residence: Required, min 10 characters
- Permanent Address: Required, min 10 characters
- Mobile: Required, exactly 10 digits, starts with 6-9

#### Section 6: Digital Signatures
```javascript
{
  parent_signature_url: "storage/path/to/signature.png",  // Optional
  student_signature_url: "storage/path/to/signature.png"  // Optional
}
```

**Implementation:**
- Canvas-based signature pad
- Export as PNG/JPEG
- Upload to Supabase Storage
- Store URL in database

---

## 📎 Document Requirements

### Required Documents

#### 1. Birth Certificate (Xerox Copy)
- **Type:** `birth_certificate`
- **Format:** PDF or JPG
- **Size:** Max 2 MB
- **Required for:** All classes
- **Special Note:** Minimum age for Nursery: 2 Years & 6 Months

#### 2. Passport Size Photo
- **Type:** `passport_photo`
- **Format:** JPG or PNG
- **Size:** Max 500 KB
- **Quantity:** 2 copies needed
- **Specifications:**
  - Recent photo (within 6 months)
  - White/light background
  - Face clearly visible
  - 35mm x 45mm dimensions

#### 3. Transfer Certificate (Original)
- **Type:** `transfer_certificate`
- **Format:** PDF or JPG
- **Size:** Max 2 MB
- **Required for:** Class I to IX only
- **Not required for:** Nursery admissions
- **Must be:** Original certificate from previous school

#### 4. Mark Sheet of Previous Class
- **Type:** `previous_marksheet`
- **Format:** PDF or JPG
- **Size:** Max 2 MB
- **Required for:** Class II to IX
- **Which marksheet:**
  - Applying for Class I → Not required
  - Applying for Class II → Class I marksheet
  - Applying for Class IX → Class VIII marksheet

### Upload Validation Rules

**Frontend Validation:**
```javascript
const documentRules = {
  birth_certificate: {
    maxSize: 2 * 1024 * 1024,  // 2 MB
    allowedTypes: ['application/pdf', 'image/jpeg', 'image/jpg'],
    required: true,
    label: 'Birth Certificate (Xerox Copy)'
  },
  passport_photo: {
    maxSize: 500 * 1024,  // 500 KB
    allowedTypes: ['image/jpeg', 'image/jpg', 'image/png'],
    required: true,
    label: 'Passport Size Photo (2 copies)'
  },
  transfer_certificate: {
    maxSize: 2 * 1024 * 1024,
    allowedTypes: ['application/pdf', 'image/jpeg', 'image/jpg'],
    required: (class) => class !== 'Nursery',  // Not for Nursery
    label: 'Transfer Certificate (Original)'
  },
  previous_marksheet: {
    maxSize: 2 * 1024 * 1024,
    allowedTypes: ['application/pdf', 'image/jpeg', 'image/jpg'],
    required: (class) => !['Nursery', 'Class I'].includes(class),
    label: 'Mark Sheet of Previous Class'
  }
}
```

**Error Messages:**
- File too large: "File size must be less than 2 MB"
- Wrong format: "Only PDF and JPG files are allowed"
- Missing file: "This document is required for admission"
- Upload failed: "Upload failed. Please try again"

---

## 🚀 Next Steps

### Phase 1: Backend Complete ✅
- [x] Database schema created
- [x] Storage bucket configured
- [x] Google OAuth enabled
- [x] RLS policies applied

### Phase 2: Frontend Development (Next)

#### A. Authentication Flow
**Files to create:**
1. `composables/useSupabase.js` - Supabase client wrapper
2. `composables/useAuth.js` - Auth helper functions
3. `pages/auth/callback.vue` - OAuth callback handler
4. `components/auth/GoogleSignIn.vue` - Sign-in button

**Features:**
- Google Sign-In button
- Session management
- Auto-redirect after login
- Error handling

#### B. Admission Form
**Files to create:**
1. `pages/admissions/apply.vue` - Main form page
2. `components/admission/FormWizard.vue` - Multi-step container
3. `components/admission/steps/StudentInfo.vue` - Step 1
4. `components/admission/steps/ParentInfo.vue` - Step 2
5. `components/admission/steps/AddressInfo.vue` - Step 3
6. `components/admission/steps/DocumentUpload.vue` - Step 4
7. `components/admission/steps/ReviewSubmit.vue` - Step 5

**Features:**
- Multi-step wizard with progress indicator
- Auto-save as draft every 30 seconds
- Form validation with Vee-Validate + Yup
- Document drag-and-drop upload
- Digital signature capture
- Preview before submit

#### C. Document Upload
**Files to create:**
1. `composables/useDocumentUpload.js` - Upload logic
2. `components/admission/DocumentUploader.vue` - Upload component
3. `components/admission/SignaturePad.vue` - Digital signature

**Features:**
- Drag & drop file upload
- File type validation
- Size validation
- Progress indicator
- Preview uploaded files
- Delete/replace files

#### D. Application Management
**Files to create:**
1. `pages/admissions/status.vue` - Check application status
2. `pages/admissions/success.vue` - Submission confirmation
3. `components/admission/ApplicationCard.vue` - Display app details

**Features:**
- View submitted application
- Download application PDF
- Track application status
- Edit draft applications

### Phase 3: Admin Dashboard (Future)

**Files to create:**
1. `pages/admin/dashboard.vue` - Overview
2. `pages/admin/applications.vue` - List all applications
3. `pages/admin/application/[id].vue` - Review single application
4. `components/admin/ApplicationFilters.vue` - Filter by status/class
5. `components/admin/DocumentVerifier.vue` - Verify documents

**Features:**
- View all applications
- Filter by status, class, date
- Verify/reject documents
- Change application status
- Download reports (Excel/PDF)
- Send notifications to parents

### Phase 4: Payment Integration (Optional)

**If needed later:**
- Razorpay/PhonePe integration
- Payment gateway setup
- Receipt generation
- Payment verification

---

## 📊 Application Workflow

### User Journey:

```
1. User visits website
   ↓
2. Clicks "Apply for Admission"
   ↓
3. Redirected to Google Sign-In
   ↓
4. Signs in with Google account
   ↓
5. Redirected to admission form
   ↓
6. Fills form (auto-saved as draft)
   ↓
7. Uploads required documents
   ↓
8. Reviews application
   ↓
9. Submits application
   ↓
10. Receives confirmation with Form Number
   ↓
11. Admin reviews application
   ↓
12. Application approved/rejected
   ↓
13. Parent receives notification
```

### Status Flow:

```
draft → submitted → under_review → approved/rejected/waitlisted
  ↑                                      ↓
  └──────────── Can edit ────────────────┘
                (only draft)
```

---

## 🛡️ Security Checklist

### Database Security:
- ✅ Row Level Security enabled on all tables
- ✅ Users can only access their own data
- ✅ Service role key kept secret (not in frontend)
- ✅ Anon key used in frontend (safe to expose)

### Storage Security:
- ✅ Private bucket (not public)
- ✅ Files organized by user ID
- ✅ Storage policies enforce user isolation
- ✅ Signed URLs for temporary access

### Authentication:
- ✅ Google OAuth (secure, no password management)
- ✅ Email verification automatic
- ✅ Session management by Supabase
- ✅ HTTPS required in production

### Frontend Security:
- ✅ Input validation (client + server)
- ✅ File type validation
- ✅ File size limits
- ✅ CSRF protection via Supabase
- ✅ XSS prevention (Vue auto-escapes)

---

## 📱 Responsive Design Notes

### Mobile-First Approach:
- Form fields stack vertically on mobile
- Touch-friendly file upload
- Large tap targets for buttons
- Signature pad works on touch devices

### Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

## 🧪 Testing Checklist

### Before Launch:
- [ ] Test Google sign-in flow
- [ ] Test form submission
- [ ] Test document upload (all types)
- [ ] Test auto-save functionality
- [ ] Test form validation
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Test with slow internet
- [ ] Test file upload limits
- [ ] Test RLS policies (try accessing other user's data)

### Test Accounts:
```
Admin: school.nishka@gmail.com
Test Parent 1: aryansurin21@gmail.com
Test Parent 2: (create another Gmail account)
```

---

## 📞 Support & Contact

**Technical Issues:**
- Email: aryansurin21@gmail.com

**School Admission Queries:**
- Email: school.nishka@gmail.com
- Phone: [Add school phone number]

---

## 📚 Additional Resources

### Supabase Documentation:
- Auth: https://supabase.com/docs/guides/auth
- Storage: https://supabase.com/docs/guides/storage
- Database: https://supabase.com/docs/guides/database

### Nuxt 3 Documentation:
- https://nuxt.com/docs

### Vue 3 Documentation:
- https://vuejs.org/guide/

---

## ✅ Setup Completion Checklist

### Backend (Supabase):
- [ ] SQL schema executed successfully
- [ ] All tables created (4 tables)
- [ ] Storage bucket created (`admission-documents`)
- [ ] Storage policies applied
- [ ] Google OAuth configured
- [ ] Redirect URLs added
- [ ] Test connection from local environment

### Environment Configuration:
- [ ] `.env` file created
- [ ] `SUPABASE_URL` added
- [ ] `SUPABASE_ANON_KEY` added
- [ ] `SUPABASE_SERVICE_KEY` added (keep secret!)
- [ ] `APP_URL` configured

### Verification:
- [ ] Can connect to Supabase from Nuxt app
- [ ] Can sign in with Google
- [ ] Can create application record
- [ ] Can upload files to storage
- [ ] RLS policies working (can't access other user's data)

---

**Document Version:** 1.0  
**Last Updated:** November 16, 2025  
**Next Review:** After Phase 2 completion

---

## 🎉 Ready to Build!

Once all backend setup is complete, we'll proceed with frontend development. The foundation is solid and secure!
