import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../common/database/prisma.service';

import type { IAuthRepository, UserWithRelations } from '../interfaces';

@Injectable()
export class AuthRepository implements IAuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  async login(username: string): Promise<UserWithRelations | null> {
    const user = await this.prisma.user.findUnique({
      where: { username },
      include: {
        permissions: true,
      },
    });

    return user;
  }
}
