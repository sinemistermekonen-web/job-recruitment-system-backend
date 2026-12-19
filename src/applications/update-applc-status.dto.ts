
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { ApplicationStatus } from './application.interface';

export class UpdateApplicationStatusDto {
  @ApiProperty({
    enum: ApplicationStatus,
    description: 'New status of the application',
  })
  @IsEnum(ApplicationStatus)
  status: ApplicationStatus;
}
