import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { I18nService, I18nContext } from 'nestjs-i18n';

import { type JWTPayload } from '../interfaces/jwt-payload.interface';
import { envs } from 'src/config/envs';

@Injectable()
export class JWTStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly i18n: I18nService) {
    const secretOrKey = envs.JWT_SECRET;

    super({
      secretOrKey,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }
  async validate(payload: JWTPayload) {
    if (!payload.isActive) {
      const message = this.i18n.t('auth.CREDENTIALS_ERROR', {
        lang: I18nContext.current()?.lang,
      });
      throw new UnauthorizedException({ message: [message] });
    }

    return {
      id: payload.id,
      permissions: payload.permissions,
      isActive: payload.isActive,
      iat: payload.iat,
      exp: payload.exp,
    };
  }
}
