import { Injectable } from '@nestjs/common';
import { randomUUID, randomBytes } from 'crypto';

@Injectable()
export class IdGeneratorService {
  uuid(): string {
    return randomUUID();
  }

  shortId(length = 16): string {
    return randomBytes(Math.ceil(length * 0.75))
      .toString('base64')
      .replaceAll(/\+/g, '-')
      .replaceAll(/\//g, '_')
      .replaceAll(/=+$/g, '')
      .substring(0, length);
  }
}