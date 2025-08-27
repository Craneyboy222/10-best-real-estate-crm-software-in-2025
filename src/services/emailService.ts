import nodemailer from 'nodemailer';
import { ErrorHandler } from '../utils/errorHandler';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'user@example.com',
    pass: 'yourpassword'
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string): Promise<void> {
    try {
      await transporter.sendMail({
        from: 'no-reply@example.com',
        to,
        subject,
        text
      });
    } catch (error) {
      ErrorHandler.handleError(error);
      throw new Error('Email sending failed');
    }
  }
}
