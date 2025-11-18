# Email Notification Setup Guide

This guide will help you set up email notifications for the admission system using **Resend** (recommended) or alternative email services.

---

## ✉️ Option 1: Resend (Recommended)

Resend is a modern email API that's easy to set up and has a generous free tier.

### Step 1: Create Resend Account

1. Go to [resend.com](https://resend.com)
2. Sign up for a free account
3. Verify your email address

### Step 2: Get API Key

1. Go to **API Keys** in the dashboard
2. Click **Create API Key**
3. Name it: `School Admission System`
4. Copy the API key (starts with `re_`)

### Step 3: Add Domain (For Production)

**For Development/Testing:**
- You can send emails immediately without domain setup
- Emails will come from `onboarding@resend.dev`
- Only send to verified email addresses

**For Production:**
1. Go to **Domains** in the dashboard
2. Click **Add Domain**
3. Enter your domain: `nishkalankaschool.edu.in`
4. Add DNS records (shown in Resend dashboard):
   ```
   Type: TXT
   Name: @
   Value: [Resend verification code]
   
   Type: MX
   Name: @
   Value: feedback-smtp.us-east-1.amazonses.com
   Priority: 10
   ```
5. Wait for verification (usually 5-30 minutes)

### Step 4: Update Environment Variables

Add to your `.env` file:

```bash
# Resend Email Configuration
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxx
ADMIN_EMAIL=admin@nishkalankaschool.edu.in
APP_URL=http://localhost:3000
```

**For Production:**
```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxx
ADMIN_EMAIL=admin@nishkalankaschool.edu.in
APP_URL=https://www.nishkalankaschool.edu.in
```

### Step 5: Update Email Sender Address

In both API files, update the `from` field:

**File: `server/api/admissions/send-confirmation-email.post.js`**
```javascript
from: 'Nishkalanka Mata English School <admissions@nishkalankaschool.edu.in>',
```

**File: `server/api/admissions/send-admin-notification.post.js`**
```javascript
from: 'Admissions System <noreply@nishkalankaschool.edu.in>',
```

### Step 6: Test Email Sending

1. Start your dev server: `npm run dev`
2. Submit a test application
3. Check console for email logs:
   ```
   ✅ Confirmation email sent to: user@example.com
   ✅ Admin notification sent
   ```
4. Check your inbox (and spam folder)

---

## 📧 Option 2: Gmail SMTP (Alternative)

If you prefer using Gmail, follow this setup:

### Step 1: Enable App Password

1. Go to Google Account Settings
2. Security → 2-Step Verification (enable if not already)
3. App passwords → Select app: Mail, Select device: Other
4. Generate password (16-character code)

### Step 2: Install Nodemailer

```bash
npm install nodemailer
```

### Step 3: Update API Endpoints

Replace Resend API calls with Nodemailer in both email endpoints:

```javascript
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: config.gmailUser,
    pass: config.gmailAppPassword
  }
})

await transporter.sendMail({
  from: '"Nishkalanka School" <noreply@gmail.com>',
  to: to,
  subject: `Application Submitted - ${formNumber}`,
  html: htmlContent
})
```

### Step 4: Update Environment Variables

```bash
GMAIL_USER=yourschool@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=admin@nishkalankaschool.edu.in
```

---

## 🧪 Testing Without Email Service

For development/testing without an email service:

### What Happens:
- Application submission works perfectly
- Emails are logged to console instead of sent
- Console shows: `⚠️ Resend API key not configured. Email would be sent to: user@example.com`
- You'll see full email content in logs

### To Enable:
Just leave `RESEND_API_KEY` empty in your `.env` file.

---

## 🔍 Troubleshooting

### Issue: Emails not received

**Check 1: API Key**
```bash
# Verify API key is set
echo $RESEND_API_KEY
```

**Check 2: Console Logs**
Look for error messages in terminal:
```
❌ Error sending confirmation email: [error details]
```

**Check 3: Resend Dashboard**
- Go to Resend dashboard → **Logs**
- Check if emails are being sent
- Look for bounce/delivery status

**Check 4: Spam Folder**
- Check spam/junk folder
- Add sender to contacts

### Issue: Domain not verified

**Solution:**
1. Check DNS records are added correctly
2. Wait 24 hours for propagation
3. Use `dig` to verify:
   ```bash
   dig TXT nishkalankaschool.edu.in
   ```

### Issue: Rate Limits

**Resend Free Tier:**
- 3,000 emails/month
- 100 emails/day

**Solution:**
- Upgrade to paid plan: $20/month for 50,000 emails

---

## 📊 Monitoring Emails

### Resend Dashboard
- View all sent emails
- Track delivery rates
- Monitor bounces and complaints
- See open rates (if tracking enabled)

### Logs to Check
```bash
# In your application console
✅ Confirmation email sent to: parent@example.com
✅ Admin notification sent to: admin@school.com

# In Supabase logs (if using Edge Functions)
[Email] Sent confirmation for application: NMES-2026-00001
```

---

## 🎨 Customizing Email Templates

### Update Email HTML

**Confirmation Email:**
Edit: `server/api/admissions/send-confirmation-email.post.js`
- Modify `htmlContent` variable
- Update school contact info
- Change colors/branding

**Admin Notification:**
Edit: `server/api/admissions/send-admin-notification.post.js`
- Modify `htmlContent` variable
- Update quick action links

### Add School Logo

1. Host logo on CDN or public folder
2. Add to email template:
```html
<img src="https://yoursite.com/images/logo.png" 
     alt="School Logo" 
     style="width: 150px; height: auto;">
```

---

## 🚀 Production Checklist

Before going live:

- [ ] Resend API key configured
- [ ] Domain verified and DNS updated
- [ ] Sender addresses updated to your domain
- [ ] Admin email set correctly
- [ ] APP_URL set to production URL
- [ ] Test email delivery
- [ ] Check spam score of emails
- [ ] Monitor first 10 submissions
- [ ] Set up email forwarding for admin@
- [ ] Add school contact info to templates
- [ ] Update phone numbers in email templates

---

## 💰 Pricing

### Resend
- **Free:** 3,000 emails/month, 100/day
- **Pro:** $20/month - 50,000 emails
- **Scale:** Custom pricing

### Gmail SMTP
- **Free:** 500 emails/day
- Limited deliverability for bulk emails

### Recommendation
Use **Resend** for better deliverability and professional appearance.

---

## 📞 Support

If you encounter issues:

1. Check Resend documentation: [resend.com/docs](https://resend.com/docs)
2. Review console logs for errors
3. Test with a personal email first
4. Contact Resend support (very responsive)

---

## ✅ Quick Setup Summary

1. Create Resend account → Get API key
2. Add to `.env`: `RESEND_API_KEY=re_xxx`
3. Set admin email: `ADMIN_EMAIL=admin@school.com`
4. Update sender addresses in API files
5. Test with `npm run dev`
6. Verify emails received
7. Deploy to production

**That's it! Your email system is ready.** 🎉
