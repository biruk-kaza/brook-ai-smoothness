# EmailJS Setup for Contact Form

## Overview

The contact form now uses **EmailJS** - a client-side email service that's perfect for static websites and single-page applications.

## Why EmailJS?

- ✅ **Works client-side** (no backend needed)
- ✅ **Free tier**: 200 emails/month
- ✅ **Easy setup**: 5-10 minutes
- ✅ **Reliable delivery**
- ✅ **Template customization**

## Setup Instructions

### Step 1: Create EmailJS Account

1. Go to https://emailjs.com
2. Click "Sign Up" (free)
3. Verify your email address
4. Log in to your dashboard

### Step 2: Add Email Service

1. In EmailJS dashboard, click **"Email Services"** in left sidebar
2. Click **"Add New Service"**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection wizard:
   - For Gmail: Allow EmailJS to access your account
   - For other providers: Enter SMTP settings
5. **Note the Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template

1. Click **"Email Templates"** in left sidebar
2. Click **"Create New Template"**
3. Use this template content:

**Subject:**
```
New Contact Form Submission: {{subject}}
```

**Content (HTML):**
```html
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #333; border-bottom: 2px solid #4F46E5; padding-bottom: 10px;">
    New Contact Form Submission
  </h2>
  
  <div style="margin: 20px 0;">
    <p style="margin: 10px 0;"><strong>From:</strong> {{from_name}}</p>
    <p style="margin: 10px 0;"><strong>Email:</strong> {{from_email}}</p>
    <p style="margin: 10px 0;"><strong>Subject:</strong> {{subject}}</p>
  </div>
  
  <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
    <h3 style="margin-top: 0; color: #555;">Message:</h3>
    <p style="white-space: pre-wrap; line-height: 1.6;">{{message}}</p>
  </div>
  
  <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
  
  <p style="color: #777; font-size: 12px;">
    This email was sent from the Brook AI website contact form.
    <br>Reply-To: {{from_email}}
  </p>
</div>
```

4. **Configure settings:**
   - **To Email**: `{{to_email}}` (this will be fetched from your Supabase `contact_info` table)
   - **Reply-To**: `{{reply_to}}`
   - **From Name**: `Brook AI Contact Form`
5. Click **"Save"**
6. **Note the Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key

1. Click **"Account"** in left sidebar
2. Find **"Public Key"** section
3. **Copy your public key** (e.g., `A1B2C3D4E5F6G7H8I`)

### Step 5: Add to Environment Variables

1. Open `.env` file in your project root
2. Replace the placeholder values:

```env
VITE_EMAILJS_SERVICE_ID="service_abc123"
VITE_EMAILJS_TEMPLATE_ID="template_xyz789"
VITE_EMAILJS_PUBLIC_KEY="A1B2C3D4E5F6G7H8I"
```

3. **Save** the file
4. **Restart your dev server**:
   ```bash
   # Stop current server (Ctrl+C), then:
   npm run dev
   ```

## Testing the Contact Form

### Requirements for Testing

✅ **User must be signed in** - Contact form now requires authentication

### Test Steps

1. **Sign in** to your account:
   - Go to http://localhost:8080/signin
   - Sign in with your credentials

2. **Go to contact page**:
   - Navigate to http://localhost:8080/contact

3. **Fill out the form**:
   - Name: Your Name
   - Email: your@email.com
   - Subject: Test Message
   - Message: This is a test message

4. **Click "Send Message"**

5. **Verify**:
   - ✅ Success toast appears
   - ✅ Form resets
   - ✅ Check your email inbox (the one configured in Supabase `contact_info`)

### Unauthenticated User Testing

1. **Sign out** (if signed in)
2. **Go to contact page**: http://localhost:8080/contact
3. **Expected behavior**:
   - ⚠️ Warning message appears: "Authentication Required"
   - 🔒 Form fields are disabled
   - 🔒 Submit button shows "Sign in to Send Message"
   - Clicking submit shows toast: "Please sign in to send a message"

## How It Works

```
User (Signed In) → Fills Form → EmailJS API → Your Email Inbox
```

1. User must be authenticated (signed in with Supabase Auth)
2. User fills out contact form
3. Form sends data to EmailJS API
4. EmailJS renders your template with the data
5. Email is sent to address from Supabase `contact_info` table
6. You receive the email in your inbox

## Authentication Requirement

**Why is sign-in required?**
- Prevents spam and abuse
- Ensures accountability
- User verification through Supabase Auth

**What happens if user isn't signed in?**
- Form fields are disabled (greyed out)
- Prominent warning message is shown
- Submit button changes to "Sign in to Send Message"
- Clicking submit redirects to sign-in page

## Troubleshooting

### "Email service not configured" error

- Check that all three environment variables are set in `.env`
- Verify the values match your EmailJS dashboard
- Restart the dev server after changing `.env`

### Email not received

- Check spam/junk folder
- Verify email template is active in EmailJS
- Check EmailJS dashboard → History for delivery status
- Ensure email service is still connected (check status in EmailJS)

### "Please sign in to send a message" error

- This is expected for unauthenticated users!
- User must sign in first at `/signin`
- After signing in, contact form will be enabled

### Form fields are disabled

- User is not signed in
- Click "Sign in here" link in the warning message
- Or navigate to `/signin` page

## EmailJS Limits

**Free Tier:**
- 200 emails per month
- 2 email services
- 2 email templates
- Perfect for small websites

**Paid Plans:**
- Start at $7/month for 1,000 emails
- More services and templates
- Priority support

## Security Features

✅ **Authentication required** - Only signed-in users can send messages  
✅ **No exposed credentials** - EmailJS public key is safe to expose  
✅ **Spam protection** - Supabase Auth prevents anonymous submissions  
✅ **Rate limiting** - EmailJS has built-in rate limiting

## Next Steps

After setup:
1. ✅ Test with a signed-in user
2. ✅ Test with an unauthenticated user (should block)
3. ✅ Verify email delivery
4. ✅ Customize email template if needed
5. ✅ Monitor EmailJS dashboard for usage

Your contact form is now **fully functional** with authentication! 🎉
