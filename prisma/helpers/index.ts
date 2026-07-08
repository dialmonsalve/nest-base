import { hashSync } from 'bcrypt';

import { randomUUID } from 'crypto';

export class Helpers {
  static hash(password: string): string {
    return hashSync(password, 10);
  }

  static jwtSecret(): string {
    return randomUUID();
  }

  static randomBetween0AndX(x: number): number {
    return Math.floor(Math.random() * x);
  }

  static getRandomUnique = <T>(arr: T[], count: number): T[] => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, arr.length));
  };

  static randomPrice() {
    return Number((Math.random() * 400 + 100).toFixed(2));
  }
}
