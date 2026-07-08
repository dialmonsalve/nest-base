import { envs } from '@config/envs';
import { Helpers } from '../helpers';

import { type PrismaClient } from 'src/common/database/generated/prisma/client';

export async function createAdmin(prisma: PrismaClient) {
  console.log('🌱 Creating user admin');
  const password = envs.DB_PASSWORD;

  if (!password) throw new Error('Verify password in.env file');
  const { id } = await prisma.user.create({
    data: {
      email: 'admin@enoiid.com',
      password: Helpers.hash(password),
      username: 'admin',
      profile: {
        create: {
          name: 'admin',
          lastName: 'admin',
          phone: '123456789',
          address: 'Avenida falsa 123',
          avatar: 'avatar.jpg',
        },
      },
    },
    select: {
      id: true,
    },
  });
  console.log('✅ Admin user created successfully');

  return id;
}
