import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service';
import { RegisterDto } from './register.dto';
import { LoginDto } from './login.dto';
import { EmailQueueService } from '../email-queue/email-queue.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private emailQueueService: EmailQueueService,
    
  ) {}

  async register(dto: RegisterDto) {
    
    const hashedPassword = await bcrypt.hash(dto.password, 12);

    const user = this.usersService.create({
      ...dto,
      email: dto.email.toLowerCase(),
      password: hashedPassword,
    });
    await this.emailQueueService.addWelcomeEmail(
  user.email,
  user.fullName,
);

    const { password, ...safeUser } = user;

    return {
      message: 'Registration successful',
      user: safeUser,
    };
  }

  async login(dto: LoginDto) {
    const user = this.usersService.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const passwordMatches = await bcrypt.compare(
      dto.password,
      user.password,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = await this.jwtService.signAsync(payload);
    const { password, ...safeUser } = user;

    return {
      message: 'Login successful',
      access_token: accessToken,
      user: safeUser,
    };
  }
}