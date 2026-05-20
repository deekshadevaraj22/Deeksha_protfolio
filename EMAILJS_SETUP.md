# 📧 EmailJS Integration Guide

## Overview

This guide will help you set up EmailJS to make your contact form fully functional.

---

## Step 1: Create EmailJS Account

1. Visit [EmailJS.com](https://www.emailjs.com/)
2. Click **"Sign Up Free"**
3. Register with email/GitHub
4. Verify your email

---

## Step 2: Create an Email Service

1. Go to **Dashboard** → **Email Services**
2. Click **"Add New Service"**
3. Select your email provider:
   - **Gmail**
   - **Outlook**
   - **Yahoo**
   - **Custom SMTP**
4. Click **"Create Service"** (copy the **Service ID**)
5. Follow the authentication prompts

### Example Service ID:
```
service_a1b2c3d4e5f6g7h8
```

---

## Step 3: Create an Email Template

1. Go to **Dashboard** → **Email Templates**
2. Click **"Create New Template"**
3. Set up template:

**Template Name**: `portfolio_contact`

**Template Content**:
```
Hello Admin,

New message from {{name}}:

Email: {{email}}
Message: {{message}}

---
This email was sent from your portfolio contact form.
```

**Template ID**: Copy after saving
```
template_a1b2c3d4e5f6g7h8
```

---

## Step 4: Get Your Public Key

1. Go to **Account** → **API Keys**
2. Copy your **Public Key**
3. Keep it safe!

**Public Key**: 
```
abcd1234efgh5678ijkl9012mnop3456
```

---

## Step 5: Update Your Contact Component

In `src/components/Contact.jsx`, uncomment and update the EmailJS setup:

```javascript
import emailjs from '@emailjs/browser'

// Initialize EmailJS (add this at the top of the component or in useEffect)
emailjs.init('YOUR_PUBLIC_KEY_HERE')

// In the handleSubmit function:
const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)

  try {
    const result = await emailjs.send(
      'service_YOUR_SERVICE_ID', // Your Service ID
      'template_portfolio_contact', // Your Template ID
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }
    )

    console.log('Email sent:', result.text)
    setSuccess(true)
    setFormData({ name: '', email: '', message: '' })
    
    // Hide success message after 3 seconds
    setTimeout(() => setSuccess(false), 3000)
  } catch (error) {
    console.error('Failed to send email:', error)
    alert('Failed to send message. Please try again.')
  } finally {
    setLoading(false)
  }
}
```

---

## Step 6: Complete Code Example

Here's the complete updated `Contact.jsx`:

```javascript
import React, { useRef, useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'

// Initialize EmailJS
emailjs.init('YOUR_PUBLIC_KEY_HERE')

export default function Contact() {
  const formRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await emailjs.send(
        'service_YOUR_SERVICE_ID',
        'template_portfolio_contact',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'deekshald22@gmail.com', // Your email
        }
      )

      setSuccess(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSuccess(false), 5000)
    } catch (error) {
      console.error('Error:', error)
      setError('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // ... rest of the component code
}
```

---

## Step 7: Test Your Setup

1. **Start dev server**: `npm run dev`
2. **Fill contact form** with test data
3. **Submit form**
4. **Check your email inbox** for the message
5. Check **EmailJS Dashboard** → **Logs** for activity

---

## Step 8: Environment Variables (Optional - for Security)

For added security, use environment variables instead of hardcoding:

### Create `.env` file in project root:
```
VITE_EMAILJS_SERVICE_ID=service_YOUR_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID=template_portfolio_contact
VITE_EMAILJS_PUBLIC_KEY=YOUR_PUBLIC_KEY_HERE
```

### Update Contact.jsx:
```javascript
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)

// In handleSubmit:
await emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  { /* data */ }
)
```

---

## Troubleshooting

### ❌ Error: "Invalid template ID"
- Check template ID is correct
- Verify template exists in EmailJS dashboard

### ❌ Error: "Invalid public key"
- Regenerate API keys in EmailJS
- Update your code with new key

### ❌ Email not received
- Check spam folder
- Verify email service settings in EmailJS
- Check EmailJS Logs for errors

### ❌ CORS Error
- Make sure EmailJS `init()` is called with correct public key
- Verify you're not exposing sensitive Service IDs

---

## EmailJS Free Plan Limits

- **Free Tier**: 200 emails/month
- **No credit card** required
- **Upgrade anytime** if needed

---

## Security Best Practices

✅ **DO**:
- Use environment variables for keys
- Keep Service ID private in `.env`
- Use HTTPS when deployed
- Validate form inputs

❌ **DON'T**:
- Expose Service ID in frontend code
- Commit `.env` to GitHub
- Log sensitive data
- Use test credentials in production

---

## Alternative Email Services

If you prefer alternatives:
- **SendGrid** - https://sendgrid.com/
- **Mailgun** - https://www.mailgun.com/
- **SendinBlue** - https://www.sendinblue.com/
- **Nodemailer** (backend required)

---

## Complete Template Example

**EmailJS Template that works well**:

```
Subject: New Portfolio Contact Request

From: {{name}}
Email: {{email}}

Message:
---
{{message}}
---

Send Time: {{date}}

---
This is an automated message from your portfolio website.
```

---

## Testing Without EmailJS

While setting up, you can test with:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  
  // Test without EmailJS
  console.log('Form submitted:', formData)
  setSuccess(true)
  setFormData({ name: '', email: '', message: '' })
  setTimeout(() => setSuccess(false), 3000)
}
```

---

## After Deployment

1. Update email service **"Authorized Recipient"** in EmailJS
2. Add your production domain to allowed origins
3. Monitor EmailJS usage in dashboard
4. Set up email forwarding if needed

---

## Support

- **EmailJS Docs**: https://www.emailjs.com/docs/
- **Email Template Variables**: https://www.emailjs.com/docs/faqs/

---

**Your contact form will be fully functional once EmailJS is configured!** 🎉
