import { User } from '../entities/user.entity';

import type { IUserResponse, IUserWithRelations } from '../interfaces';

export class UserMapper {
  /**
   *  Transform what comes from Prisma (DB) to the Domain Entity
   */
  static toDomain(raw: IUserWithRelations): User {
    const user = new User(raw);

    if (raw.profile) {
      user.profile = raw.profile;
    }

    return user;
  }

  /**
   * Transform the Entity into a response DTO (cleaning sensitive data)
   */
  static toResponse(user: User): IUserResponse {
    return {
      id: user.id,
      name: user.profile?.name,
      lastName: user.profile?.lastName,
      username: user.username,
      email: user.email,
      address: user.profile?.address,
      avatar: user.profile?.avatar,
      phone: user.profile?.phone,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      createdById: user.createdById,
      updatedById: user.updatedById,
      permissions: user.permissions?.map((p) => `${p.module}:${p.action}`),
    };
  }
}
