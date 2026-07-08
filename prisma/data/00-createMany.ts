import { type PrismaClient } from '@generated-prisma/client';

import {
  createAppSecurityConfig,
  createUsers,
  createPermissions,
  createAdmin,
} from './';

export async function createMany(prisma: PrismaClient) {

  await createAppSecurityConfig(prisma);
  await createPermissions(prisma);

  const adminId = await createAdmin(prisma);

  await createUsers(prisma, adminId);

}
