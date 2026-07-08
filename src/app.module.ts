import * as path from 'node:path';

import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { Module } from '@nestjs/common';

import {
  I18nModule,
  AcceptLanguageResolver,
  QueryResolver,
  HeaderResolver,
} from 'nestjs-i18n';

import { PrismaModule } from './common/common.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProfileModule } from './profile/profile.module';

import { JwtAuthGuard } from '@aGuards/jwt-auth.guard';
import { PermissionsGuard } from '@aGuards/permissions.guard';
import { TokenRefreshInterceptor } from '@aInterceptors/token-refresh.interceptor';
import { envs } from './config/envs';

@Module({
  imports: [
    I18nModule.forRoot({
      fallbackLanguage: 'es',
      loaderOptions: {
        path: path.join(
          process.cwd(),
          envs.NODE_ENV === 'production' ? 'dist/src/i18n/' : 'src/i18n/'
        ),
        watch: true,
      },
      resolvers: [
        new HeaderResolver(['x-lang']),
        AcceptLanguageResolver,
        new QueryResolver(['lang']),
      ],
    }),
    PrismaModule,
    UsersModule,
    ProfileModule,
    AuthModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TokenRefreshInterceptor,
    },
  ],
})
export class AppModule {}
