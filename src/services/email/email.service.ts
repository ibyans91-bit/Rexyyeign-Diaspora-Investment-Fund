import nodemailer from 'nodemailer';
import { config } from 'dotenv';

// Load environment variables
config();

// Types
type SendMailOptions = {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  attachments?: any[];
};

export class EmailService {
  private transporter: nodemailer.Transporter;
  private defaultFrom: string;

  constructor() {
    // Validate required environment variables
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
      throw new Error('GMAIL_USER and GMAIL_PASS must be defined in environment variables');
    }

    this.defaultFrom = `"My App" <${process.env.GMAIL_USER}>`;
    
    // Create reusable transporter object using the default SMTP transport
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // Verify connection configuration
    this.verifyConnection();
  }

  private async verifyConnection(): Promise<void> {
    try {
      await this.transporter.verify();
      console.log('Server is ready to take our messages');
    } catch (error) {
      console.error('Failed to connect to email server:', error);
      throw new Error('Failed to connect to email server');
    }
  }

  async sendMail(options: SendMailOptions) {
    const { to, subject, text, html, attachments = [] } = options;

    try {
      const info = await this.transporter.sendMail({
        from: this.defaultFrom,
        to: Array.isArray(to) ? to.join(', ') : to,
        subject,
        text,
        html: html || text, // Fallback to text if html is not provided
        attachments,
      });

      console.log('Message sent: %s', info.messageId);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('Error sending email:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error occurred' 
      };
    }
  }

  // Example method for sending a welcome email
  async sendWelcomeEmail(to: string, name: string) {
    return this.sendMail({
      to,
      subject: `Welcome to My App, ${name}!`,
      text: `Hello ${name},\n\nThank you for signing up to My App! We're excited to have you on board.\n\nBest regards,\nThe My App Team`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #4a6cf7;">Welcome to My App, ${name}!</h1>
          <p>Thank you for signing up to My App! We're excited to have you on board.</p>
          <p>Best regards,<br>The My App Team</p>
        </div>
      `,
    });
  }
}

// Create a singleton instance
export const emailService = new EmailService();
