# 🚀 Quick Start Guide - Email Notifications

## 📋 What You Have Now

✅ **Complete email notification system implemented!**

Your admission system now automatically sends:
1. ✉️ Confirmation email to applicants
2. 📧 Notification email to admins
3. ⏰ Submission timestamps on success page

---

## 🎯 Current Setup Status

### ✅ Code Complete
- Email API endpoints created
- Email templates designed
- Submission flow updated
- Success page enhanced
- Configuration added

### 🔧 Configuration Needed
You have 2 options to start using emails:

---

## Option 1: Test Mode (No Setup Required) ⚡

**Perfect for testing right now!**

Your `.env` file already has:
```bash
RESEND_API_KEY=
ADMIN_EMAIL=school.nishka@gmail.com
```

**What happens:**
- ✅ Application submission works perfectly
- 📝 Emails are logged to console (not actually sent)
- 🔍 You can see exactly what would be sent
- ⚡ Zero configuration needed

**To test:**
```bash
# 1. Start your dev server
npm run dev

# 2. Submit a test application
# → Go to http://localhost:3000/admissions/apply

# 3. Check your terminal console
# You'll see:
⚠️ Resend API key not configured. Email would be sent to: user@example.com
📧 Email content: { formNumber, studentName, ... }
```

---

## Option 2: Live Emails with Resend 📧

**Takes 5 minutes to set up!**

### Step 1: Create Resend Account

1. Go to [resend.com](https://resend.com)
2. Click "Sign Up"
3. Verify your email
4. ✅ Free account = 3,000 emails/month!

### Step 2: Get API Key

1. In Resend dashboard, click **"API Keys"**
2. Click **"Create API Key"**
3. Name it: `School Admission System`
4. Click **"Create"**
5. **Copy the key** (starts with `re_`)

### Step 3: Update .env File

Open your `.env` file and update this line:

```bash
# Change from:
RESEND_API_KEY=

# To:
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Step 4: Update Email Sender

**Edit this file:**
`server/api/admissions/send-confirmation-email.post.js`

**Find line ~257, change:**
```javascript
// FROM:
from: 'Nishkalanka Mata English School <admissions@yourdomain.com>',

// TO:
from: 'Nishkalanka Mata English School <admissions@nishkalankaschool.edu.in>',
```

**Edit this file:**
`server/api/admissions/send-admin-notification.post.js`

**Find line ~185, change:**
```javascript
// FROM:
from: 'Admissions System <noreply@yourdomain.com>',

// TO:
from: 'Admissions System <noreply@nishkalankaschool.edu.in>',
```

### Step 5: Test!

```bash
# Restart your server
npm run dev

# Submit a test application
# → Go to http://localhost:3000/admissions/apply
# → Fill the form and submit

# Check your console
✅ Confirmation email sent to: parent@example.com
✅ Admin notification sent
```

**Check your email inbox!** (Don't forget spam folder)

---

## 📧 What Emails Look Like

### User Confirmation Email

**Subject:** `Application Submitted - NMES-2026-00001 | Nishkalanka Mata English School`

**Content:**
- ✓ Green success icon
- 📋 Form number: **NMES-2026-00001**
- 👤 Student: RAHUL SHARMA
- 📚 Class: Class I  
- 📅 Submitted: 18 November 2025 at 02:30 PM
- 📝 Next Steps:
  1. Application Review
  2. Document Verification
  3. Admission Decision (7-10 days)
- 📞 School Contact Info

### Admin Notification Email

**Subject:** `🔔 New Application: NMES-2026-00001 - RAHUL SHARMA (Class I)`

**Content:**
- 🔔 Alert badge: "REQUIRES REVIEW"
- 📋 Form Number
- 👤 Student Details
- 📧 Parent Email
- 📱 Mobile Number
- 🔗 Quick Actions:
  - [View Full Application]
  - [All Applications]

---

## 🧪 Testing Checklist

Before you go live, test these:

- [ ] Submit a test application
- [ ] Check console for success logs
- [ ] Verify user email received
- [ ] Verify admin email received
- [ ] Check emails display correctly on mobile
- [ ] Verify form number is correct
- [ ] Check timestamp is accurate
- [ ] Test with different email addresses
- [ ] Verify links work in emails
- [ ] Check spam folder if not received

---

## 🔧 Customization Guide

### Change School Contact Info

**Edit:** `server/api/admissions/send-confirmation-email.post.js`

**Find around line 230:**
```javascript
📞 Phone: +91-XXXXXXXXXX<br>
📧 Email: admissions@nishkalankaschool.edu.in
```

**Change to your actual numbers:**
```javascript
📞 Phone: +91-1234567890<br>
📧 Email: admissions@nishkalankaschool.edu.in
```

### Add School Logo

**1. Add logo to public folder:**
```
public/images/logo.png
```

**2. Edit email template, add after `<div class="header">`:**
```html
<div style="text-align: center; padding: 20px;">
  <img src="https://www.nishkalankaschool.edu.in/images/logo.png" 
       alt="School Logo" 
       style="width: 150px; height: auto;">
</div>
```

### Change Email Colors

**Primary Blue → Your School Color:**

Find in email templates:
```css
background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
```

Change to your colors:
```css
background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
```

---

## 🐛 Troubleshooting

### Issue: "Emails not received"

**Solution 1:** Check spam folder
**Solution 2:** Verify RESEND_API_KEY is set in `.env`
**Solution 3:** Check console for errors

### Issue: "Invalid API key"

**Solution:** 
1. Generate new key in Resend
2. Copy full key (starts with `re_`)
3. Update `.env`
4. Restart server

### Issue: "Domain not allowed"

**For Development:**
- Use `onboarding@resend.dev` as sender
- Only send to verified emails

**For Production:**
- Add your domain in Resend
- Update DNS records
- Wait 24 hours for verification

### Issue: "Rate limit exceeded"

**Free tier limits:**
- 100 emails/day
- 3,000 emails/month

**Solution:** Upgrade to Pro ($20/month)

---

## 📊 Monitoring

### Check Resend Dashboard

After sending emails:
1. Go to [resend.com](https://resend.com)
2. Click **"Logs"** in sidebar
3. See all sent emails
4. Check delivery status
5. View bounce/complaint rates

### Check Console Logs

Watch your terminal for:
```bash
✅ Application submitted: NMES-2026-00001
📧 Sending confirmation email...
✅ Confirmation email sent to: user@example.com
📧 Sending admin notification...
✅ Admin notification sent
```

---

## 💡 Pro Tips

1. **Test First**
   - Use test mode initially
   - Verify everything works
   - Then add real API key

2. **Monitor Regularly**
   - Check Resend dashboard weekly
   - Monitor delivery rates
   - Watch for bounces

3. **Backup Email**
   - Keep Gmail SMTP as backup
   - Can switch if needed

4. **Save Templates**
   - Keep email HTML in separate files
   - Version control your templates
   - Test changes in staging

---

## 🚀 Production Deployment

Before going live:

### 1. Domain Setup (Optional but Recommended)

**In Resend Dashboard:**
1. Click **"Domains"**
2. Add your domain: `nishkalankaschool.edu.in`
3. Add DNS records shown
4. Wait for verification

### 2. Update Environment Variables

**In your hosting (Vercel/Netlify):**
```bash
RESEND_API_KEY=re_live_xxxxxxxxxx
ADMIN_EMAIL=admin@nishkalankaschool.edu.in
APP_URL=https://www.nishkalankaschool.edu.in
```

### 3. Update Sender Addresses

Use your verified domain:
```javascript
from: 'Admissions <admissions@nishkalankaschool.edu.in>'
```

### 4. Test Production

- Submit real test application
- Verify emails sent
- Check delivery
- Monitor for 24 hours

---

## 📈 Next Phase (Future)

Once basic emails work, you can add:

1. **Status Update Emails**
   - Email when application reviewed
   - Email when documents verified
   - Email for interview invite

2. **Reminder Emails**
   - Incomplete application reminders
   - Document submission reminders

3. **Bulk Operations**
   - Send to all applicants
   - Batch status updates

4. **Advanced Features**
   - PDF attachments
   - Multi-language emails
   - SMS notifications
   - WhatsApp alerts

---

## ✅ Quick Decision Tree

**Do you want emails NOW?**
- YES → Follow Option 2 (5 minutes)
- NO → Keep Option 1 (already working)

**Have Resend account?**
- YES → Just add API key to `.env`
- NO → Create account (2 minutes)

**Ready for production?**
- YES → Verify domain, update sender
- NO → Use test mode, plan later

---

## 📞 Need Help?

### Documentation
- 📖 Detailed setup: `EMAIL_SETUP_GUIDE.md`
- 🔐 Environment vars: `.env.example`
- 📝 Full summary: `EMAIL_NOTIFICATIONS_SUMMARY.md`

### Common Resources
- Resend Docs: [resend.com/docs](https://resend.com/docs)
- Resend Support: Very responsive via chat
- Email Testing: [mail-tester.com](https://www.mail-tester.com)

---

## 🎉 You're All Set!

**Your system is ready to:**
- ✅ Send professional emails
- ✅ Notify admins instantly
- ✅ Confirm submissions to users
- ✅ Track everything automatically

**Choose your path:**
- 🧪 **Test Mode:** Works right now, zero setup
- 🚀 **Live Mode:** 5 minutes to configure

**Either way, you're ready to go!** 🎊

---

## 📝 Quick Commands Reference

```bash
# Start development server
npm run dev

# Check environment variables
echo $RESEND_API_KEY

# Test email sending
# → http://localhost:3000/admissions/apply
# → Submit form
# → Check console + inbox

# View console logs
# Terminal will show:
✅ Email sent
⚠️ Email skipped (no API key)
❌ Email failed: [error]
```

---

**Ready to test? Start with Option 1 (test mode) and submit your first application!** 🚀
