import { UserRole } from '../common/enums/user.role.enum';

export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: Date;
}