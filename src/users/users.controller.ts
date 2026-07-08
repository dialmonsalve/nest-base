import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseUUIDPipe,
  Req,
  Query,
  Patch,
} from '@nestjs/common';

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginateUserDto } from './dto/paginate-user.dto';
import { PaginatedResult } from '@cPaginate/interface';
import { Permissions } from '@aDecorators/permission.decorator';

import type { IUserRequest, IUserResponse } from './interfaces';
import type { ApiResponse } from '@cInterfaces/api-response';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Permissions('USER:CREATE')
  @Post()
  create(
    @Body() createUserDto: CreateUserDto,
    @Req() req: IUserRequest
  ): Promise<ApiResponse> {
    return this.usersService.create(createUserDto, req.user.id);
  }

  @Permissions('USER:READ')
  @Get()
  findAll(
    @Query() paginateDto: PaginateUserDto
  ): Promise<PaginatedResult<IUserResponse>> {
    return this.usersService.findAll(paginateDto);
  }

  @Permissions('USER:READ')
  @Get('find/:username')
  findByUsername(@Param('username') username: string): Promise<IUserResponse> {
    return this.usersService.findByUsername(username);
  }

  @Permissions('USER:READ')
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string): Promise<IUserResponse> {
    return this.usersService.findById(id);
  }

  @Permissions('USER:UPDATE')
  @Patch(':id/toggle-active')
  toggleActive(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: IUserRequest
  ): Promise<ApiResponse> {
    return this.usersService.toggleActive(id, req.user.id);
  }

  @Permissions('USER:UPDATE')
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Req() req: IUserRequest
  ): Promise<ApiResponse> {
    return this.usersService.update(id, updateUserDto, req.user.id);
  }
}
