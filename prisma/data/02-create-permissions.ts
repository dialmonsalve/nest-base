import { type PrismaClient } from '@generated-prisma/client';

import type { PermissionCreateManyInput } from '@generated-prisma/models';

export async function createPermissions(prisma: PrismaClient) {
  const permissions: PermissionCreateManyInput[] = [
    { module: 'USER', action: 'ASSIGN_PERMISSION' },
    { module: 'USER', action: 'CREATE' },
    { module: 'USER', action: 'DELETE' },
    { module: 'USER', action: 'READ' },
    { module: 'USER', action: 'UPDATE' },
  ];

  for (const perm of permissions) {
    await prisma.permission.upsert({
      where: { module_action: { module: perm.module, action: perm.action } },
      update: {},
      create: perm,
    });
  }

  console.log('✅ Permissions have been created');
}
