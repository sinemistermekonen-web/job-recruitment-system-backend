import { IsEnum } from 'class-validator';
import { ApplicationStatus } from './application.interface';

export class UpdateApplicationStatusDto {
  @IsEnum(ApplicationStatus)
  status: ApplicationStatus;
  
}