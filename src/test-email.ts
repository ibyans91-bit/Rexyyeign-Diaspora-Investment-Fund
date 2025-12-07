// Test script for email service
import { emailService } from './services/email/email.service';

async function testEmail() {
  try {
    console.log('Sending test email...');
    
    const result = await emailService.sendWelcomeEmail(
      'recipient@example.com', // Replace with actual recipient email
      'Test User'
    );

    if (result.success) {
      console.log('Test email sent successfully!');
      console.log('Message ID:', result.messageId);
    } else {
      console.error('Failed to send test email:', result.error);
    }
  } catch (error) {
    console.error('Error in test email script:', error);
  } finally {
    // Close the connection pool
    process.exit(0);
  }
}

testEmail();
