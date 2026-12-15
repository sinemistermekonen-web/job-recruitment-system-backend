
import { Module } from '@nestjs/common';
import { ApplicationsController } from './applications.controller';
import { ApplicationsService } from './application.service';
import { JobListingsModule } from '../job-listings/job-listings.module';
import { UsersModule } from '../users/users.module';
import { EmailQueueModule } from '../email-queue/email-queue.module';

@Module({
  imports: [
    JobListingsModule,
    UsersModule,
    EmailQueueModule,
  ],
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
  exports: [ApplicationsService],
})
export class ApplicationsModule {}
