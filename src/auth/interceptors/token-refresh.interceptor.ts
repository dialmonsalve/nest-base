import { Reflector } from '@nestjs/core';
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

import { type IUserRequest } from '../interfaces/user.request.interface';
import { type Response } from 'express';

@Injectable()
export class TokenRefreshInterceptor implements NestInterceptor {
  private readonly TOKEN_LIFETIME_SEC = 15 * 60;
  private readonly REFRESH_THRESHOLD_SEC = 5 * 60;

  constructor(
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector
  ) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return next.handle();

    const request = context.switchToHttp().getRequest<IUserRequest>();
    const response = context.switchToHttp().getResponse<Response>();
    const user = request.user;

    if (user && user.exp) {
      const secondsLeft = user.exp - Math.floor(Date.now() / 1000);

      if (secondsLeft <= this.REFRESH_THRESHOLD_SEC && secondsLeft > 0) {
        const newToken = this.jwtService.sign(
          {
            id: user.id,
            permissions: user.permissions,
            isActive: user.isActive,
          },
          { expiresIn: `${this.TOKEN_LIFETIME_SEC}s` }
        );
        response.setHeader('X-New-Token', `Bearer ${newToken}`);
        response.setHeader('Access-Control-Expose-Headers', 'X-New-Token');
      }
    }

    return next.handle();
  }
}
