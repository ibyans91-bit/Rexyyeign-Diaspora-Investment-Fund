require('dotenv').config();
const nodemailer = require('nodemailer');

// Create a test account if needed (for ethereal.email testing)
async function createTestAccount() {
  const testAccount = await nodemailer.createTestAccount();
  
  // Create a SMTP transporter object
  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  return { transporter, testAccount };
}

// Create a Gmail transporter
function createGmailTransporter() {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
    console.error('Error: GMAIL_USER and GMAIL_PASS must be set in .env file');
    process.exit(1);
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });
}

async function sendTestEmail() {
  try {
    // Use Gmail for real emails or test account for development
    const useTestAccount = !process.env.GMAIL_USER || !process.env.GMAIL_PASS;
    
    let transporter;
    let testAccount;
    
    if (useTestAccount) {
      console.log('Using test account (ethereal.email)');
      const result = await createTestAccount();
      transporter = result.transporter;
      testAccount = result.testAccount;
    } else {
      console.log('Using Gmail account');
      transporter = createGmailTransporter();
    }

    // Verify connection configuration
    await transporter.verify();
    console.log('Server is ready to take our messages');

    // Send mail with defined transport object
    const info = await transporter.sendMail({
      from: '"Test Sender" <test@example.com>',
      to: 'recipient@example.com', // Change to your recipient's email
      subject: 'Test Email from Node.js',
      text: 'Hello from Node.js!',
      html: '<b>Hello from Node.js!</b>',
    });

    console.log('Message sent: %s', info.messageId);
    
    if (useTestAccount) {
      // Preview only available when sending through an Ethereal account
      console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    } else {
      console.log('Email sent via Gmail');
    }
    
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

// Run the test
sendTestEmail();
