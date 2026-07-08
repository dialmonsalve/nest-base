import { BadRequestException, Inject, Injectable } from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { I18nService, I18nContext } from 'nestjs-i18n';
import { CryptoService } from '@cServices/crypto.service';

import { LoginUserDto } from './dto/login-user.dto';

import type { IAuthRepository, LoginResponse } from './interfaces';
import type{ JWTPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    @Inject('IAuthRepository')
    private readonly authRepository: IAuthRepository,
    private readonly jwtService: JwtService,
    private readonly i18n: I18nService,
    private readonly crypto: CryptoService
  ) {}
  async login(loginUserDto: LoginUserDto): Promise<LoginResponse> {
    const { password, username } = loginUserDto;

    const user = await this.authRepository.login(username);

    const badRequestMessage = this.i18n.t('auth.CREDENTIALS_ERROR', {
      lang: I18nContext.current()?.lang,
    });

    if (!user) {
      throw new BadRequestException([badRequestMessage]);
    }

    const isValidPassword = this.crypto.compare(password, user.password);

    if (!isValidPassword) {
      throw new BadRequestException([badRequestMessage]);
    }

    const permissions = user.permissions.map((p) => `${p.module}:${p.action}`);

    return {
      token: this.getJwtToken({
        id: user.id,
        permissions,
        isActive: user.isActive,
      }),
    };
  }

  private getJwtToken(payload: JWTPayload): string {
    return this.jwtService.sign(payload, { expiresIn: '2h' });
  }
}
