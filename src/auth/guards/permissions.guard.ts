import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { I18nContext, I18nService } from 'nestjs-i18n';

import { IS_PUBLIC_KEY } from '@aDecorators/public.decorator';
import { PERMISSIONS_KEY } from '@aDecorators/permission.decorator';
import { IUserRequest } from '../interfaces';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private i18n: I18nService
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(), context.getClass()
    ]);
    if (isPublic) return true;

    const req = context.switchToHttp().getRequest<IUserRequest>();;
    const user = req.user;

    if (!user?.permissions) {
      throw new ForbiddenException({
        message: [this.i18n.t('auth.FORBIDDEN_EXCEPTION', { lang: I18nContext.current()?.lang })],
        statusCode: 403,
      });
    }

    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
      context.getHandler(), context.getClass()
    ]);

    if (!requiredPermissions?.length) return true;

    const hasAll = requiredPermissions.every(perm => user.permissions.includes(perm));

    if (!hasAll) {
      throw new ForbiddenException({
        message: [this.i18n.t('auth.FORBIDDEN_EXCEPTION', { lang: I18nContext.current()?.lang })],
        statusCode: 403,
      });
    }

    return true;
  }
}