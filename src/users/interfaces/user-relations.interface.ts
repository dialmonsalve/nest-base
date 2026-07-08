import { User, Profile, Permission } from '@generated-prisma/client';

export type IUserWithRelations = User & {
  profile?: Profile | null;
  createdBy: User | null;
  updatedBy: User | null;
  permissions?: Permission[];
};
