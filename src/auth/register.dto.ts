
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';

import { UserRole } from '../common/enums/user.role.enum';

export class RegisterDto {
  @ApiProperty({
    example: 'Sinemister Mekonen',
    description: 'Full name of the user',
  })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({
    example: 'sinem@example.com',
    description: 'User email address',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'Password123!',
    description: 'Password must contain at least 8 characters',
  })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({
    enum: [UserRole.EMPLOYER, UserRole.APPLICANT],
    example: UserRole.APPLICANT,
    description: 'Account role',
  })
  @IsEnum([UserRole.EMPLOYER, UserRole.APPLICANT])
  role: UserRole;
}
