import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from './generated/prisma/client';

import { Pool } from 'pg';
import { envs } from 'src/config/envs';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const url = envs.DATABASE_URL;

    const pool = new Pool({ connectionString: url });
    const adapter = new PrismaPg(pool);

    super({
      log: envs.NODE_ENV === 'production' ? [] : ['query', 'error', 'warn'],  
      adapter,
    });
  }

  async onModuleInit() {
    try {
      await this.$connect();
    } catch (error) {
      console.error('Error connecting to DB:', error);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
