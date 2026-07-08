import { Module } from '@nestjs/common';

import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UserTranslationHandler } from './translation/user-translation.handler';
import { UserRepository } from './repository/user.repository';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    UserTranslationHandler,
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
  ],
  imports: [],
})
export class UsersModule {}
