
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { MailService } from '../mail/mail.service';

@Processor('email')
export class EmailProcessor extends WorkerHost {
  constructor(private readonly mailService: MailService) {
    super();
  }

  async process(job: Job): Promise<void> {
    switch (job.name) {
      case 'welcome-email':
        await this.mailService.sendWelcomeEmail(
          job.data.email,
          job.data.fullName,
        );
        break;

      case 'application-status-email':
        await this.mailService.sendApplicationStatusEmail(
          job.data.email,
          job.data.jobTitle,
          job.data.status,
        );
        break;

      default:
        throw new Error(`Unknown email job: ${job.name}`);
    }
  }
}
