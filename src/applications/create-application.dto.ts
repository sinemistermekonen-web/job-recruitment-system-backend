import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';

export class CreateApplicationDto {
  @IsUUID()
  jobId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  coverLetter: string;
}