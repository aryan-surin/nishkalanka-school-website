# Payment Gateway Re-Enable Guide

## 🚫 Current Status: TEMPORARILY DISABLED

Payment gateways (Stripe/Razorpay) have been **temporarily disabled** on **October 26, 2025**.

The application now uses **offline payment workflow** where students:
1. Submit admission application
2. Receive reference number
3. Visit school office to pay ₹520 (Cash/Cheque/DD)

---

## 📁 Files Modified

### Server API Files (Commented Out)
All Stripe import statements have been commented with `// TODO: PAYMENT - Re-enable when ready`:

1. **`/server/api/stripe/create-checkout.js`**
   - Status: Import commented, returns 503 error
   - Purpose: Creates Stripe checkout session
   
2. **`/server/api/stripe/verify-payment.js`**
   - Status: Import commented, returns 503 error
   - Purpose: Verifies payment after checkout
   
3. **`/server/api/stripe/webhook.js`**
   - Status: Import commented, returns placeholder response
   - Purpose: Handles Stripe webhooks
   
4. **`/server/api/stripe/resume-payment.js`**
   - Status: Import commented, returns 503 error
   - Purpose: Resumes incomplete payment sessions

### Frontend Components Modified

5. **`/components/admission/PaymentSummary.vue`**
   - Changed: "Proceed to Payment" → "Submit Application"
   - Added: Offline payment notice (yellow banner)
   - Event: Emits `payment-complete` with `pending_offline_payment` status
   - Kept: Fee display (₹500 + ₹20 = ₹520)

6. **`/pages/admissions/thank-you.vue`**
   - Added: Complete offline payment instructions
   - Changed: Payment status from "Completed" → "Pending"
   - Added: School office hours, payment methods, contact info

---

## 🔄 How to Re-Enable Payment Gateway

### Prerequisites
1. Stripe account setup with API keys
2. Webhook endpoint configured
3. Environment variables set

### Step 1: Uncomment Stripe Imports

In each file, find and uncomment:

```javascript
// Before:
// TODO: PAYMENT - Re-enable when ready
// import Stripe from 'stripe';

// After:
import Stripe from 'stripe';
```

**Files to update:**
- `/server/api/stripe/create-checkout.js`
- `/server/api/stripe/verify-payment.js`
- `/server/api/stripe/webhook.js`
- `/server/api/stripe/resume-payment.js`

### Step 2: Remove Temporary Return Statements

In each API file, remove:
```javascript
// Remove this:
export default defineEventHandler(async (event) => {
  // TEMPORARY: Payment gateway disabled
  return createError({
    statusCode: 503,
    statusMessage: 'Payment gateway temporarily unavailable.'
  });
  
  /* COMMENTED OUT - Re-enable when ready
```

And remove closing comment:
```javascript
  */
  // END COMMENTED OUT CODE
});
```

### Step 3: Update PaymentSummary Component

**File:** `/components/admission/PaymentSummary.vue`

**Change button action:**
```javascript
// Change from:
@click="submitApplication"
// To:
@click="initiatePayment"
```

**Uncomment original payment function:**
```javascript
// Find and uncomment:
/* TODO: PAYMENT - Re-enable when payment gateway is ready
const initiatePayment = async () => {
  // ... payment code
*/
```

**Remove temporary offline notice:**
- Delete the yellow banner section
- Restore original "Payment Information" box

### Step 4: Update Thank You Page

**File:** `/pages/admissions/thank-you.vue`

**Remove offline payment section:**
```vue
<!-- Delete this entire section: -->
<!-- TEMPORARY: Offline Payment Instructions -->
<div class="bg-yellow-50 border-l-4 border-accent...">
  <!-- All offline payment content -->
</div>
```

**Restore online payment status:**
```vue
<!-- Change from: -->
<div class="bg-yellow-50 border border-yellow-200 p-3 rounded text-gray-800 text-sm">
  <p class="font-semibold">Payment Status: Pending (Offline Payment Required)</p>
</div>

<!-- To: -->
<div class="bg-green-50 border border-green-100 p-3 rounded text-green-800 text-sm">
  <p class="font-semibold">Payment Status: Completed</p>
</div>
```

### Step 5: Install Stripe Package (if needed)

```bash
# If package was uninstalled:
npm install stripe @stripe/stripe-js
```

### Step 6: Configure Environment Variables

Create/update `.env` file:
```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# App URL for redirects
NUXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 7: Test Payment Flow

1. Start dev server: `npm run dev`
2. Navigate to `/admissions/form`
3. Fill out application
4. Test Stripe checkout
5. Verify webhook handling
6. Check database updates

---

## 💰 Current Fee Structure

**Application Fee:** ₹500.00  
**Processing Fee:** ₹20.00  
**Total:** ₹520.00

*Amounts are configured in `/server/api/stripe/create-checkout.js` (lines 57-73)*

To change fees, update:
```javascript
{
  price_data: {
    currency: 'inr',
    product_data: {
      name: 'Application Fee',
      description: `Admission Application Fee - Reference #${referenceNumber}`
    },
    unit_amount: 50000, // ₹500.00 in paise (change this)
  },
  quantity: 1,
}
```

---

## 🔐 Security Checklist

Before going live:

- [ ] Use production Stripe keys (not test keys)
- [ ] Set up webhook signature verification
- [ ] Enable HTTPS on your domain
- [ ] Configure proper CORS settings
- [ ] Add rate limiting to payment endpoints
- [ ] Set up payment failure notifications
- [ ] Test refund workflow
- [ ] Review Stripe dashboard settings
- [ ] Set up payment reconciliation
- [ ] Configure receipt emails

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot find package 'stripe'"
**Solution:** Run `npm install stripe`

### Issue: Webhook signature verification failed
**Solution:** Check `STRIPE_WEBHOOK_SECRET` in `.env`

### Issue: Payment succeeds but database not updated
**Solution:** Check webhook endpoint is receiving events

### Issue: Redirect URL not working
**Solution:** Verify `NUXT_PUBLIC_APP_URL` is correct

---

## 📞 Support Resources

- **Stripe Documentation:** https://stripe.com/docs/api
- **Nuxt 3 Runtime Config:** https://nuxt.com/docs/guide/going-further/runtime-config
- **Webhook Testing:** Use Stripe CLI or ngrok for local testing

---

## ✅ Verification Checklist

After re-enabling:

- [ ] Stripe package installed
- [ ] All import statements uncommented
- [ ] Temporary return statements removed
- [ ] Environment variables configured
- [ ] PaymentSummary button triggers `initiatePayment`
- [ ] Thank-you page shows online payment status
- [ ] Webhooks configured in Stripe dashboard
- [ ] Test payment completes successfully
- [ ] Database records payment status
- [ ] Email confirmations sent
- [ ] Error handling works properly

---

**Last Updated:** October 26, 2025  
**Modified By:** Payment Gateway Temporary Disable Script  
**Status:** Offline Payment Active, Online Payment Disabled
