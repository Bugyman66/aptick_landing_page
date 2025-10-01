// Mock API server for newsletter development
// This simulates the newsletter API endpoint behavior

import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(join(__dirname, 'dist')));

// Mock email service
const mockEmailService = {
  sendToSupport: async (email, timestamp, source) => {
    console.log('\n📧 EMAIL TO SUPPORT:');
    console.log(`To: support@virtualconnekt.com.ng`);
    console.log(`Subject: New Newsletter Subscription - Aptick`);
    console.log(`Email: ${email}`);
    console.log(`Source: ${source}`);
    console.log(`Timestamp: ${timestamp}`);
    console.log('─'.repeat(50));
    
    // Simulate email delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  },

  sendConfirmationToUser: async (email) => {
    console.log('\n✅ CONFIRMATION EMAIL TO USER:');
    console.log(`To: ${email}`);
    console.log(`Subject: Welcome to Aptick Updates!`);
    console.log(`Content: Welcome message with subscription confirmation`);
    console.log('─'.repeat(50));
    
    // Simulate email delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return true;
  }
};

// Newsletter subscription endpoint
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email, timestamp, source } = req.body;

    // Validate email
    if (!email || !email.includes('@')) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address'
      });
    }

    console.log('\n🔥 NEW NEWSLETTER SUBSCRIPTION:');
    console.log(`Email: ${email}`);
    console.log(`Source: ${source}`);
    console.log(`Time: ${timestamp}`);

    // Send email to support
    await mockEmailService.sendToSupport(email, timestamp, source);

    // Send confirmation to user
    await mockEmailService.sendConfirmationToUser(email);

    // Simulate success response
    res.json({
      success: true,
      message: 'Subscription successful! Check your email for confirmation.'
    });

    console.log('✅ Newsletter subscription processed successfully\n');

  } catch (error) {
    console.error('❌ Newsletter subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Subscription failed. Please try again.'
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Newsletter API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Mock Newsletter API Server running on port ${PORT}`);
  console.log(`📧 Email notifications will be logged to console`);
  console.log(`🌐 API endpoint: http://localhost:${PORT}/api/newsletter`);
  console.log('─'.repeat(60));
});

export default app;