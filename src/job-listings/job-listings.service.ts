import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { Job } from './job.interface';
import { CreateJobDto } from './create-job.dto';
import { UpdateJobDto } from './update-job.dto';
import { UserRole } from '../common/enums/user.role.enum';

@Injectable()
export class JobListingsService {
  private jobs: Job[] = [];

  create(createJobDto: CreateJobDto, employerId: string): Job {
    const job: Job = {
      id: randomUUID(),
      ...createJobDto,
      employerId,
      createdAt: new Date(),
    };

    this.jobs.push(job);
    return job;
  }

  findAll(): Job[] {
    return this.jobs;
  }

  findOne(id: string): Job {
    const job = this.jobs.find((item) => item.id === id);

    if (!job) {
      throw new NotFoundException('Job listing not found');
    }

    return job;
  }

  update(
    id: string,
    updateJobDto: UpdateJobDto,
    userId: string,
    role: UserRole,
  ): Job {
    const job = this.findOne(id);

    if (role !== UserRole.ADMIN && job.employerId !== userId) {
      throw new ForbiddenException('You can only update your own jobs');
    }

    Object.assign(job, updateJobDto);

    return job;
  }

  remove(id: string, userId: string, role: UserRole) {
    const job = this.findOne(id);

    if (role !== UserRole.ADMIN && job.employerId !== userId) {
      throw new ForbiddenException('You can only delete your own jobs');
    }

    this.jobs = this.jobs.filter((item) => item.id !== id);

    return {
      message: 'Job listing deleted successfully',
    };
  }
}