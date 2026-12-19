
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateJobDto {
  @ApiProperty({
    example: 'Frontend Developer',
    description: 'Job title',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'We are looking for a skilled frontend developer.',
    description: 'Job description and requirements',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    example: 'ABC Technologies',
    description: 'Company offering the job',
  })
  @IsString()
  @IsNotEmpty()
  company: string;

  @ApiProperty({
    example: 'Addis Ababa, Ethiopia',
    description: 'Job location',
  })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiPropertyOptional({
    example: 25000,
    description: 'Optional salary amount; must be zero or greater',
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  salary?: number;
}
