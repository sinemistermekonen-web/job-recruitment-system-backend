
import { Module } from '@nestjs/common';
import { JobListingsController } from './job-listings.controller';
import { JobListingsService } from './job-listings.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@Module({
  controllers: [JobListingsController],
  providers: [
    JobListingsService,
    JwtAuthGuard,
    RolesGuard,
  ],
   exports: [JobListingsService],
})
export class JobListingsModule {}
