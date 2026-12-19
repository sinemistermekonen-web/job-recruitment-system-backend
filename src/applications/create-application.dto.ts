
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';

export class CreateApplicationDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'ID of the job being applied for',
  })
  @IsUUID()
  jobId: string;

  @ApiProperty({
    example: 'I am interested in this position because my skills match the requirements.',
    description: 'Applicant cover letter, maximum 1000 characters',
    maxLength: 1000,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  coverLetter: string;
}
