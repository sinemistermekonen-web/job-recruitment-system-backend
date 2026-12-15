
import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { Application, ApplicationStatus } from './application.interface';
import { CreateApplicationDto } from './create-application.dto';
import { JobListingsService } from '../job-listings/job-listings.service';
import { UpdateApplicationStatusDto } from './update-applc-status.dto';
import { UserRole } from '../common/enums/user.role.enum';
import { UsersService } from '../users/users.service';
import { EmailQueueService } from '../email-queue/email-queue.service';
@Injectable()
export class ApplicationsService {
  private applications: Application[] = [];

  constructor(
    private jobListingsService: JobListingsService,
    private usersService: UsersService,
    private emailQueueService: EmailQueueService,
  ) {}

  // 1. Applicant submits an application
  create(
    dto: CreateApplicationDto,
    applicantId: string,
  ): Application {
    this.jobListingsService.findOne(dto.jobId);

    const existingApplication = this.applications.find(
      (application) =>
        application.jobId === dto.jobId &&
        application.applicantId === applicantId,
    );

    if (existingApplication) {
      throw new ConflictException(
        'You have already applied for this job',
      );
    }

    const application: Application = {
      id: randomUUID(),
      jobId: dto.jobId,
      applicantId,
      coverLetter: dto.coverLetter,
      status: ApplicationStatus.PENDING,
      createdAt: new Date(),
    };

    this.applications.push(application);

    return application;
  }

  // 2. Applicant views their own applications
  findMyApplications(applicantId: string): Application[] {
    return this.applications.filter(
      (application) => application.applicantId === applicantId,
    );
  }

  // 3. Employer or admin views applications for a job
  findByJob(
    jobId: string,
    userId: string,
    role: UserRole,
  ): Application[] {
    const job = this.jobListingsService.findOne(jobId);

    if (role !== UserRole.ADMIN && job.employerId !== userId) {
      throw new ForbiddenException(
        'You can only view applications for your own jobs',
      );
    }

    return this.applications.filter(
      (application) => application.jobId === jobId,
    );
  }

  // 4. Employer or admin updates application status

async updateStatus(
  id: string,
  dto: UpdateApplicationStatusDto,
  userId: string,
  role: UserRole,
): Promise<Application> {
  const application = this.applications.find(
    (item) => item.id === id,
  );

  if (!application) {
    throw new NotFoundException('Application not found');
  }

  const job = this.jobListingsService.findOne(application.jobId);

  if (role !== UserRole.ADMIN && job.employerId !== userId) {
    throw new ForbiddenException(
      'You can only update applications for your own jobs',
    );
  }

   // Avoid sending duplicate notifications for an unchanged status
  if (application.status === dto.status) {
    return application;
  }

  application.status = dto.status;
  
  const applicant = this.usersService.findById(
    application.applicantId,
  );

  if (applicant) {
    await this.emailQueueService.addApplicationStatusEmail(
  applicant.email,
  job.title,
  application.status,
);
  }

  return application;
}
}
  