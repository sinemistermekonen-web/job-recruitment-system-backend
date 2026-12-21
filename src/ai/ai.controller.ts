import { ApiBearerAuth ,ApiBody} from '@nestjs/swagger';
import {
  Controller,
  Post,
  Body,
  Request,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';

import { AiService } from './ai.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user.role.enum';

@ApiBearerAuth()
@Controller('ai')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('analyze-cv')
  @Roles(UserRole.APPLICANT)
  @ApiBody({
  schema: {
    type: 'object',
    properties: {
      filename: {
        type: 'string',
        example: 'your-uploaded-cv.pdf',
      },
      jobId: {
        type: 'string',
        example: 'your-job-id',
      },
    },
    required: ['filename', 'jobId'],
  },
})

  analyzeCv(
    @Body('filename') filename: string,
    @Body('jobId') jobId: string,
    @Request() req: any,
  ) {
    if (!filename || !jobId) {
      throw new BadRequestException(
        'CV filename and job ID are required',
      );
    }

    return this.aiService.analyzeStoredCv(
      filename,
      jobId,
      req.user.userId,
    );
  }
}
