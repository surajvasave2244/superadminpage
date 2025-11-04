import { Role } from './role.enum';

export interface User {
  id: string;
  username: string;
  email: string;
  role: Role;
  token?: string; // Optional JWT token
}
