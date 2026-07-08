import { type PrismaClient } from '@generated-prisma/client';

export async function deleteMany(prisma: PrismaClient) {
  console.log('🧹 Cleaning data base...');

  await prisma.$transaction(async (tx) => {
    await tx.profile.deleteMany();
    await tx.user.deleteMany();
    await tx.permission.deleteMany();
  });

  console.log('✅ Database cleaning successfully');
}
