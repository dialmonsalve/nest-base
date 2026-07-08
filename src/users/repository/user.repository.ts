import { Injectable } from '@nestjs/common';

import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserMapper } from '../mappers/user.mapper';
import { PaginateUserDto } from '../dto/paginate-user.dto';
import { PaginationHelper } from 'src/common/paginate/paginate.helper';
import { PrismaService } from '@cDatabase/prisma.service';

import type {
  ALLOWED_SORT_USER_FIELDS,
  IUserRepository,
  IUserResponse,
} from '../interfaces';
import type { PaginatedResult } from '@cPaginate/interface';
import type { Prisma } from '@generated-prisma/client';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto, createdById: string): Promise<string> {
    const { profile, ...userData } = data;

    await this.prisma.user.create({
      data: {
        ...userData,
        permissions: {
          connect: userData.permissions?.map((id) => ({ id })),
        },
        createdById,
        updatedById: createdById,
        profile: {
          create: profile,
        },
      },
    });

    const name = `${profile.name} ${profile.lastName}`;

    return name;
  }

  async findById(id: string): Promise<IUserResponse | null> {
    return await this.findOne({
      id,
      NOT: { username: 'admin' },
    });
  }

  async findByUsername(username: string): Promise<IUserResponse | null> {
    return await this.findOne({
      username,
      NOT: { username: 'admin' },
    });
  }

  async findStateById(id: string): Promise<{ isActive: boolean } | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { isActive: true },
    });

    if (!user) return null;

    return user;
  }

  async findAll(
    paginationDto: PaginateUserDto
  ): Promise<PaginatedResult<IUserResponse>> {
    const {
      page = 1,
      limit = 10,
      sortBy,
      order,
      isActive,
      search,
    } = paginationDto;
    const skip = (page - 1) * limit;

    const where = this.filter(isActive, search);

    const [total, users] = await Promise.all([
      this.prisma.user.count({
        where,
      }),
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        include: {
          createdBy: true,
          updatedBy: true,
          profile: true,
        },
        orderBy: this.buildOrderBy(sortBy, order),
      }),
    ]);

    const data = users.map((user) => {
      const domain = UserMapper.toDomain(user);
      return UserMapper.toResponse(domain);
    });

    return PaginationHelper.createResponse(data, total, paginationDto);
  }

  async update(
    id: string,
    data: UpdateUserDto,
    updatedById: string
  ): Promise<string> {
    const { profile, permissions, ...userFields } = data;
    const user = await this.prisma.user.update({
      where: { id },
      data: {
        ...userFields,
        updatedById,
        ...(permissions !== undefined && {
          permissions: { set: permissions.map((id) => ({ id })) },
        }),
        ...(profile && {
          profile: { update: profile },
        }),
      },
      include: { profile: true },
    });

    return `${user.profile?.name} ${user.profile?.lastName}`;
  }

  async toggleActive(
    id: string,
    isActive: boolean,
    updatedById: string
  ): Promise<{
    name: string;
    isActive: boolean;
  }> {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        isActive,
        updatedById,
      },
      select: { isActive: true, profile: true },
    });

    const name = `${updatedUser.profile?.name} ${updatedUser.profile?.lastName}`;

    return {
      name,
      isActive: updatedUser.isActive,
    };
  }

  private async findOne(
    where: Prisma.UserWhereUniqueInput
  ): Promise<IUserResponse | null> {
    const user = await this.prisma.user.findUnique({
      where,
      include: {
        profile: true,
        createdBy: true,
        updatedBy: true,
        permissions: true,
      },
    });

    if (!user) return null;

    const userEntity = UserMapper.toDomain(user);

    return UserMapper.toResponse(userEntity);
  }

  private filter(isActive?: boolean, search?: string): Prisma.UserWhereInput {
    const searchTerm = search?.trim();

    return {
      username: { not: 'admin' },
      ...(isActive !== undefined && { isActive }),
      ...(searchTerm && {
        OR: [
          { username: { contains: searchTerm, mode: 'insensitive' } },
          { email: { contains: searchTerm, mode: 'insensitive' } },
          {
            profile: {
              is: { name: { contains: searchTerm, mode: 'insensitive' } },
            },
          },
          {
            profile: {
              is: {
                lastName: { contains: searchTerm, mode: 'insensitive' },
              },
            },
          },
        ],
      }),
    };
  }

  private buildOrderBy(
    sortBy?: (typeof ALLOWED_SORT_USER_FIELDS)[number],
    order: 'asc' | 'desc' = 'desc'
  ): Prisma.UserOrderByWithRelationInput[] {
    if (!sortBy) return [{ createdAt: 'desc' }];

    const orderMap: Record<string, Prisma.UserOrderByWithRelationInput> = {
      id: { id: order },
      createdAt: { createdAt: order },
      email: { email: order },
      name: { profile: { name: order } },
      createdBy: { createdBy: { username: order } },
      updatedBy: { updatedBy: { username: order } },
    };

    return orderMap[sortBy] ? [orderMap[sortBy]] : [{ createdAt: 'desc' }];
  }
}
