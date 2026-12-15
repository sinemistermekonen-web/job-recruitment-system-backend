
import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class EmailQueueService {
  constructor(
    @InjectQueue('email')
    private readonly emailQueue: Queue,
  ) {}

  async addWelcomeEmail(email: string, fullName: string) {
    return this.emailQueue.add(
      'welcome-email',
      { email, fullName },
      {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 5000,
        },
      },
    );
  }

  async addApplicationStatusEmail(
    email: string,
    jobTitle: string,
    status: string,
  ) {
    return this.emailQueue.add(
      'application-status-email',
      { email, jobTitle, status },
      {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 5000,
        },
      },
    );
  }
}
