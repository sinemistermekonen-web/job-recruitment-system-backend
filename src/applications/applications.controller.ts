import { ApiBearerAuth } from '@nestjs/swagger';

import {
  Body,
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Request,
  UseGuards,
} from '@nestjs/common';

import { ApplicationsService } from './application.service';
import { CreateApplicationDto } from './create-application.dto';
import { UpdateApplicationStatusDto } from './update-applc-status.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user.role.enum';

@ApiBearerAuth()
@Controller('applications')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ApplicationsController {
  constructor(
    private applicationsService: ApplicationsService,
  ) {}

  // Applicant submits an application
  @ApiBearerAuth()
  @Post()
  @Roles(UserRole.APPLICANT)
  create(@Body() dto: CreateApplicationDto, @Request() req:any) {
    return this.applicationsService.create(dto, req.user.userId);
  }

  // Applicant views their own applications
  @ApiBearerAuth()
  @Get('my-applications')
  @Roles(UserRole.APPLICANT)
  findMyApplications(@Request() req:any) {
    return this.applicationsService.findMyApplications(
      req.user.userId,
    );
  }

  // Employer or admin views applications for a job
  @ApiBearerAuth()
  @Get('job/:jobId')
  @Roles(UserRole.EMPLOYER, UserRole.ADMIN)
  findByJob(@Param('jobId') jobId: string, @Request() req:any) {
    return this.applicationsService.findByJob(
      jobId,
      req.user.userId,
      req.user.role,
    );
  }

  // Employer or admin updates application status
  @Patch(':id/status')
  @Roles(UserRole.EMPLOYER, UserRole.ADMIN)
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateApplicationStatusDto,
    @Request() req:any,
  ) {
    return this.applicationsService.updateStatus(
      id,
      dto,
      req.user.userId,
      req.user.role,
    );
  }
}