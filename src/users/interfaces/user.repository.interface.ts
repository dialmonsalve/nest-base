import type { PaginatedResult } from 'src/common/paginate/interface';
import type { CreateUserDto } from '../dto/create-user.dto';
import type { IUserResponse } from './user-response-dto.interface';
import type { PaginateUserDto } from '../dto/paginate-user.dto';
import type { UpdateUserDto } from '../dto/update-user.dto';

export interface IUserRepository {
  findAll(
    paginationDto: PaginateUserDto
  ): Promise<PaginatedResult<IUserResponse>>;

  findById(id: string): Promise<IUserResponse | null>;

  findByUsername(username: string): Promise<IUserResponse | null>;

  findStateById(id: string): Promise<{ isActive: boolean } | null>;

  create(data: CreateUserDto, createdById: string): Promise<string>;

  update(id: string, data: UpdateUserDto, updatedById: string): Promise<string>;

  toggleActive(
    id: string,
    isActive: boolean | undefined,
    updatedById: string
  ): Promise<{ isActive: boolean; name: string }>;
}
