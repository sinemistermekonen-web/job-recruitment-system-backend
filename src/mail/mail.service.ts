
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    const port = Number(this.configService.get('MAIL_PORT', 587));

    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('MAIL_HOST'),
      port,
      secure: port === 465,
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASSWORD'),
      },
    });
  }

  async sendEmail(to: string, subject: string, html: string) {
    const host = this.configService.get<string>('MAIL_HOST');
    const user = this.configService.get<string>('MAIL_USER');
    const password = this.configService.get<string>('MAIL_PASSWORD');

    if (!host || !user || !password) {
  throw new Error('Email not sent: SMTP settings are missing.');
}

    try {
      await this.transporter.sendMail({
        from: this.configService.get<string>('MAIL_FROM', user),
        to,
        subject,
        html,
      });

      this.logger.log(`Email sent to ${to}`);
    } catch (error) {
      this.logger.error('Failed to send email', error);
      throw error;
    }
  }

  async sendWelcomeEmail(email: string, fullName: string) {
    return this.sendEmail(
      email,
      'Welcome to Job Recruitment System',
      `<h2>Welcome, ${fullName}!</h2>
       <p>Your account has been created successfully.</p>`,
    );
  }

  async sendApplicationStatusEmail(
    email: string,
    jobTitle: string,
    status: string,
  ) {
    return this.sendEmail(
      email,
      'Application Status Update',
      `<h2>Application Update</h2>
       <p>Your application for <strong>${jobTitle}</strong>
       has been updated to: <strong>${status}</strong>.</p>`,
    );
  }
}
