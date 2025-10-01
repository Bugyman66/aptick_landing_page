# Email Newsletter API Implementation

## Overview
This document explains how to implement the backend API for handling newsletter subscriptions.

## API Endpoint: `/api/newsletter`

### Request
```
POST /api/newsletter
Content-Type: application/json

{
  "email": "user@example.com",
  "timestamp": "2025-10-01T12:00:00.000Z",
  "source": "aptick-landing"
}
```

### Response
```json
{
  "success": true,
  "message": "Subscription successful"
}
```

## Backend Implementation Options

### Option 1: Node.js/Express Server
```javascript
const express = require('express');
const nodemailer = require('nodemailer');
const app = express();

// Email transporter setup
const transporter = nodemailer.createTransporter({
  service: 'gmail', // or your email provider
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password'
  }
});

app.post('/api/newsletter', async (req, res) => {
  const { email, timestamp, source } = req.body;

  try {
    // Send notification to support email
    await transporter.sendMail({
      from: 'noreply@virtualconnekt.com.ng',
      to: 'support@virtualconnekt.com.ng',
      subject: 'New Newsletter Subscription - Aptick',
      html: `
        <h2>New Newsletter Subscription</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Source:</strong> ${source}</p>
        <p><strong>Timestamp:</strong> ${timestamp}</p>
      `
    });

    // Send confirmation to user
    await transporter.sendMail({
      from: 'noreply@virtualconnekt.com.ng',
      to: email,
      subject: 'Welcome to Aptick Updates!',
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <h1 style="color: #3B82F6;">Welcome to Aptick!</h1>
          <p>Thank you for subscribing to our newsletter. You'll be the first to know about:</p>
          <ul>
            <li>Product updates and new features</li>
            <li>Early access opportunities</li>
            <li>Blockchain billing innovations</li>
            <li>Community events and announcements</li>
          </ul>
          <p>Stay tuned for exciting updates!</p>
          <p>Best regards,<br>The Aptick Team</p>
        </div>
      `
    });

    res.json({ success: true, message: 'Subscription successful' });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ success: false, message: 'Subscription failed' });
  }
});
```

### Option 2: Netlify Functions
Create `netlify/functions/newsletter.js`:
```javascript
const nodemailer = require('nodemailer');

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const { email, timestamp, source } = JSON.parse(event.body);
  
  // Similar implementation as above
  // ...
  
  return {
    statusCode: 200,
    body: JSON.stringify({ success: true, message: 'Subscription successful' })
  };
};
```

### Option 3: Vercel API Routes
Create `api/newsletter.js`:
```javascript
const nodemailer = require('nodemailer');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Implementation similar to Express example
  // ...
}
```

## Email Service Providers

### Recommended Services:
1. **SendGrid** - Professional email service with APIs
2. **Mailgun** - Developer-friendly email service
3. **AWS SES** - Scalable email service
4. **Gmail SMTP** - Simple setup for small volumes

## Environment Variables
```
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
SUPPORT_EMAIL=support@virtualconnekt.com.ng
```

## Security Considerations
1. Use environment variables for sensitive data
2. Implement rate limiting
3. Validate email formats
4. Add CORS headers
5. Use HTTPS only
6. Implement email verification flow

## Database Integration (Optional)
Store subscriptions in a database:
```sql
CREATE TABLE newsletter_subscriptions (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  source VARCHAR(100),
  subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);
```