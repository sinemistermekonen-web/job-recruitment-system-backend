
import {
  Body,
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Request,
  UseGuards,
} from '@nestjs/common';

import { ApiBearerAuth } from '@nestjs/swagger';

import { JobListingsService } from './job-listings.service';
import { CreateJobDto } from './create-job.dto';
import { UpdateJobDto } from './update-job.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user.role.enum';

@Controller('job-listings')
export class JobListingsController {
  constructor(private jobListingsService: JobListingsService) {}

  // Public: anyone can view all jobs
  @Get()
  findAll() {
    return this.jobListingsService.findAll();
  }

  // Public: anyone can view one job
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.jobListingsService.findOne(id);
  }

  // Employer only: create a job
  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.EMPLOYER)
  create(@Body() dto: CreateJobDto, @Request() req: any) {
    return this.jobListingsService.create(dto, req.user.userId);
  }

  // Employer or admin: update a job
  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.EMPLOYER, UserRole.ADMIN)
  update(
    @Param('id') id: string,
    @Body() dto: UpdateJobDto,
    @Request() req: any,
  ) {
    return this.jobListingsService.update(
      id,
      dto,
      req.user.userId,
      req.user.role,
    );
  }

  // Employer or admin: delete a job
  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.EMPLOYER, UserRole.ADMIN)
  remove(@Param('id') id: string, @Request() req: any) {
    return this.jobListingsService.remove(
      id,
      req.user.userId,
      req.user.role,
    );
  }
}
