import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import { UserTranslationHandler } from './translation/user-translation.handler';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginateUserDto } from './dto/paginate-user.dto';
import { CryptoService } from '@cServices/crypto.service';

import type { IUserRepository, IUserResponse } from './interfaces';
import type { PaginatedResult } from '@cPaginate/interface';
import type { ApiResponse } from '@cInterfaces/api-response';

@Injectable()
export class UsersService {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,

    private readonly tr: UserTranslationHandler,
    private readonly encryption: CryptoService
  ) {}

  async create(
    createUserDto: CreateUserDto,
    createdById: string
  ): Promise<ApiResponse> {
    const { email, username, password, profile, ...rest } = createUserDto;
    const data = {
      ...rest,
      password: this.encryption.hash(password),
      email: email.toLocaleLowerCase(),
      username: username.toLocaleLowerCase(),
      profile: {
        ...profile,
        name: profile.name.toLocaleLowerCase(),
        lastName: profile.lastName.toLocaleLowerCase(),
      },
    };

    const name = await this.userRepository.create(data, createdById);

    return {
      message: this.tr.create(name),
      statusCode: 201,
      error: null,
      type: this.tr.general('common.CREATE'),
    };
  }

  async findAll(
    paginationDto: PaginateUserDto
  ): Promise<PaginatedResult<IUserResponse>> {
    return await this.userRepository.findAll(paginationDto);
  }

  async findById(id: string): Promise<IUserResponse> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      const notFoundMessage = this.tr.general('database.NOT_FOUND');
      throw new NotFoundException([notFoundMessage]);
    }

    return user;
  }

  async findByUsername(username: string): Promise<IUserResponse> {
    const user = await this.userRepository.findByUsername(username);
    if (!user) {
      const notFoundMessage = this.tr.general('database.NOT_FOUND');
      throw new NotFoundException([notFoundMessage]);
    }

    return user;
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
    updatedById: string
  ): Promise<ApiResponse> {
    const { profile, ...rest } = updateUserDto;

    const data = {
      ...rest,
      ...(profile && {
        profile: {
          ...profile,
          name: profile.name.toLocaleLowerCase(),
          lastName: profile.lastName.toLocaleLowerCase(),
        },
      }),
    };

    const name = await this.userRepository.update(id, data, updatedById);

    return {
      message: this.tr.update(name),
      statusCode: 200,
      error: null,
      type: this.tr.general('common.UPDATE'),
    };
  }

  async toggleActive(id: string, updatedById: string): Promise<ApiResponse> {
    const currentUser = await this.userRepository.findStateById(id);

    if (!currentUser) {
      const notFoundMessage = this.tr.general('database.NOT_FOUND');
      throw new NotFoundException([notFoundMessage]);
    }

    const { name, isActive } = await this.userRepository.toggleActive(
      id,
      !currentUser.isActive,
      updatedById
    );

    return {
      message: this.tr.toggle(name, isActive),
      statusCode: 200,
      error: null,
      type: this.tr.general('common.UPDATE'),
    };
  }
}
