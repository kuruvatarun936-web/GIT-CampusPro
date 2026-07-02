import { Role } from '../enums/role.enum';

export interface User {
  id: string;
  fullName: string;
  email: string;
  username: string;
  role: Role;
  department: string;
  avatar: string;
}
