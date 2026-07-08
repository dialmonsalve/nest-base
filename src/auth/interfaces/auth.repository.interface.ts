import { User, Permission } from '@generated-prisma/client';

export interface LoginResponse {
  token: string;
}

export type UserWithRelations = User & {
  permissions: Permission[];
};

export interface IAuthRepository {
  login(username: string): Promise<UserWithRelations | null>;
}
