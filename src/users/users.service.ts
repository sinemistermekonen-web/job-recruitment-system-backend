
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { User } from './user.interface';
import { UserRole } from '../common/enums/user.role.enum';
import { randomUUID } from 'crypto';

type SafeUser = Omit<User, 'password'>;

@Injectable()
export class UsersService {
  private users: User[] = [];

  // Register a new user
  create(data: {
    fullName: string;
    email: string;
    password: string;
    role: UserRole;
  }): User {
    const existingUser = this.findByEmail(data.email);

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const user: User = {
      id: randomUUID(),
      ...data,
      email: data.email.toLowerCase(),
      createdAt: new Date(),
    };

   this.users.push(user);

const { password, ...safeUser } = user;

return safeUser as User;
  }

  // Find user by email (used during login)
  findByEmail(email: string): User | undefined {
    return this.users.find(
      (user) => user.email === email.toLowerCase(),
    );
  }

  // Find user by ID (used internally)
  findById(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  // Return users without their passwords
  findAll(): SafeUser[] {
    return this.users.map(({ password, ...user }) => user);
  }

  // Find one user without exposing their password
  findOne(id: string): SafeUser {
    const user = this.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const { password, ...safeUser } = user;

    return safeUser;
  }

  // Update a user's role
  updateRole(id: string, role: UserRole): SafeUser {
    const user = this.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.role = role;

    const { password, ...safeUser } = user;

    return safeUser;
  }

  // Delete a user
  remove(id: string): { message: string } {
    const user = this.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    this.users = this.users.filter(
      (item) => item.id !== id,
    );

    return { message: 'User deleted successfully' };
  }
}
