import { Type } from 'class-transformer';

import { Profile as ProfileEntity } from '../../profile/entities/profile.entity';
import PermissionMinified from '@cMinified/permission.minified';
import UserMinified from '@cMinified/user.minified';

import type { User as PrismaUser } from '@generated-prisma/client';
import type { IUserWithRelations } from '../interfaces';

export class User implements PrismaUser {
  id!: string;
  password!: string;
  isActive!: boolean;
  username!: string;
  email!: string;
  createdById!: string | null;
  updatedById!: string | null;
  createdAt!: Date;
  updatedAt!: Date;
  isTwoFactorEnabled!: boolean;
  requirePasswordChange!: boolean;
  tokenVersion!: number;
  twoFactorSecret!: string | null;

  @Type(() => ProfileEntity)
  profile!: ProfileEntity | null;

  @Type(() => UserMinified)
  createdBy!: UserMinified;

  @Type(() => UserMinified)
  updatedBy!: UserMinified;

  @Type(() => PermissionMinified)
  permissions?: PermissionMinified[];

  constructor(data: IUserWithRelations) {
    Object.assign(this, data);

    if (data.profile) {
      this.profile = data.profile;
    }

    if (data.permissions) {
      this.permissions = data.permissions;
    }
  }
}
