import { Injectable } from '@nestjs/common';
import { hashSync, compareSync } from 'bcrypt';

@Injectable()
export class CryptoService {
  hash(password: string): string {
    return hashSync(password, 10);
  }

  compare(password: string, hashed: string): boolean {
    return compareSync(password, hashed);
  }


}