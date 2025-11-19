# Post-Submission Redirect Implementation

## ✅ Changes Completed

### 1. **Redirect Logic in apply.vue**
- Added check for existing submission in `onMounted` hook
- Users who already submitted are redirected to `/admissions/status` page
- Prevents duplicate submissions and confusion with empty forms

**File**: `pages/admissions/apply.vue`
**Lines**: 780-802

```javascript
onMounted(async () => {
  // Require authentication
  const isAuth = await requireAuth()
  if (!isAuth) return

  // Check if user already submitted application for this year
  if (user.value?.email) {
    const existingSubmission = await checkExistingSubmission(user.value.email)
    
    if (existingSubmission) {
      console.log('⚠️ User already submitted application:', existingSubmission.form_number)
      
      // Redirect to status page with their submitted application
      navigateTo({
        path: '/admissions/status',
        query: { 
          formNumber: existingSubmission.form_number 
        }
      })
      return
    }
  }

  // Load existing draft if any
  if (user.value?.email) {
    await loadDraft(user.value.email)
  }
  // ... rest of onMounted logic
})
```

### 2. **checkExistingSubmission() Function**
- Added to `useAdmissionForm.js` composable
- Queries database for submitted applications matching user email + academic year
- Returns submitted application data or null
- Non-blocking with error handling

**File**: `composables/useAdmissionForm.js`
**Lines**: 170-192

```javascript
const checkExistingSubmission = async (email) => {
  try {
    console.log('🔍 Checking for existing submission for:', email)
    
    const { data, error } = await client
      .from('applications')
      .select('*')
      .eq('email', email)
      .eq('academic_year', '2026')
      .eq('status', 'submitted')
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned - user hasn't submitted yet
        return null
      }
      throw error
    }

    return data
  } catch (error) {
    console.error('Error checking existing submission:', error)
    return null
  }
}
```

### 3. **Updated Status Page**
- Modified to handle direct navigation with `formNumber` query parameter
- Auto-loads application when redirected from apply page
- Added `onMounted` hook to detect and auto-fetch applications

**File**: `pages/admissions/status.vue`
**Lines**: 260-310

```javascript
const checkStatus = async (formNumberParam = null) => {
  const numberToCheck = formNumberParam || formNumber.value.trim()
  // ... fetch application logic
}

onMounted(() => {
  const queryFormNumber = route.query.formNumber
  if (queryFormNumber) {
    console.log('📋 Auto-loading application:', queryFormNumber)
    checkStatus(queryFormNumber)
  }
})
```

## 🔧 Database Fix Required

### **CRITICAL: Run SQL Script in Supabase**

The current RLS (Row Level Security) policy is blocking submissions with a 403 error. You must run the SQL script to fix this.

**File**: `supabase-fix-submission.sql`

**Steps**:
1. Open Supabase Dashboard
2. Go to SQL Editor
3. Copy and paste the entire contents of `supabase-fix-submission.sql`
4. Click "Run" to execute

**What it does**:
- ✅ Adds `submitted_at` TIMESTAMPTZ column
- ✅ Drops old restrictive RLS policy
- ✅ Creates new policy allowing `status = 'submitted'`
- ✅ Includes verification query

### Expected Result:
```sql
-- Before: 403 Forbidden (RLS blocks submitted status)
-- After: 200 OK (submission succeeds)
```

## 📋 User Flow

### **Before Changes**:
1. User submits application
2. Gets redirected to success page
3. Navigates back to `/admissions/apply`
4. Sees empty form (confusing!)
5. Could accidentally submit multiple applications

### **After Changes**:
1. User submits application ✅
2. Gets redirected to success page ✅
3. Navigates back to `/admissions/apply`
4. **Automatically redirected to `/admissions/status?formNumber=NMES-2026-XXXXXX`** ✅
5. Sees their submitted application details ✅
6. Cannot create duplicate submission ✅

## 🧪 Testing Checklist

### Before SQL Fix:
- [ ] Try submitting application → Expect 403 error in Network tab
- [ ] Check browser console → See "Failed to submit application"

### After SQL Fix:
- [ ] Run SQL script in Supabase
- [ ] Verify `submitted_at` column exists in applications table
- [ ] Verify new RLS policy shows in database policies

### Test Complete Flow:
1. [ ] Create account / Sign in
2. [ ] Fill out admission form
3. [ ] Submit application
4. [ ] Verify redirect to success page
5. [ ] Check email for confirmation (both user and admin)
6. [ ] Navigate to `/admissions/apply` manually
7. [ ] **Should auto-redirect to status page** ✅
8. [ ] Verify application details display correctly
9. [ ] Check database for `submitted_at` timestamp

## 🎯 Benefits

1. **Prevents Duplicate Submissions**: One application per academic year per student
2. **Better UX**: Users see their submitted application instead of empty form
3. **Clear Status Tracking**: Centralized status page shows submission details
4. **Data Integrity**: RLS policy ensures proper status transitions
5. **Professional Flow**: Matches expectations from modern applications

## 📝 Notes

- **Academic Year**: Currently hardcoded as '2026' in `checkExistingSubmission()`
- **Email Validation**: Uses email from authenticated user session
- **Draft Behavior**: Drafts are NOT checked - only submitted applications
- **Query Parameter**: Status page uses `?formNumber=NMES-2026-XXXXXX` for direct access

## 🚀 Next Steps

1. **IMMEDIATE**: Run `supabase-fix-submission.sql` in Supabase SQL Editor
2. **Test**: Complete the testing checklist above
3. **Monitor**: Check for any console errors or 403 responses
4. **Verify**: Ensure email notifications send successfully after submission

## 🐛 Troubleshooting

### Still getting 403 error after SQL fix:
- Check if SQL script ran successfully
- Verify RLS policy name matches: "Users can update and submit applications"
- Check Supabase logs for policy violations

### Redirect not working:
- Check browser console for `checkExistingSubmission` logs
- Verify user is authenticated (has email in session)
- Confirm application status is exactly 'submitted' (not 'Submitted' or 'SUBMITTED')

### Status page not loading:
- Check query parameter format: `?formNumber=NMES-2026-XXXXXX`
- Verify form_number exists in database
- Check Supabase connection and RLS policies for SELECT

## 📦 Files Modified

1. `pages/admissions/apply.vue` - Added redirect check in onMounted
2. `composables/useAdmissionForm.js` - Added checkExistingSubmission function
3. `pages/admissions/status.vue` - Added auto-load from query params
4. `supabase-fix-submission.sql` - Created database fix script

---

**Implementation Date**: 2025
**Developer**: GitHub Copilot
**Status**: ✅ Code Complete | ⏳ Awaiting SQL Execution
