import { Helpers } from 'prisma/helpers';
import { type PrismaClient } from 'src/common/database/generated/prisma/client';

const password = '123456';

export async function createUsers(prisma: PrismaClient, adminId: string) {
  console.log('🌱 Creating users');
  const users = [
    {
      email: 'user1@email.com',
      password: Helpers.hash(password),
      username: 'user1',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Carlos',
          lastName: 'Gómez',
          phone: '111111111',
          address: 'Calle 1',
          avatar: 'avatar2.jpg',
        },
      },
    },
    {
      email: 'user2@email.com',
      password: Helpers.hash(password),
      username: 'user2',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'María',
          lastName: 'López',
          phone: '222222222',
          address: 'Calle 2',
          avatar: 'avatar3.jpg',
        },
      },
    },
    {
      email: 'user3@email.com',
      password: Helpers.hash(password),
      username: 'user3',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Pedro',
          lastName: 'Martínez',
          phone: '333333333',
          address: 'Calle 3',
          avatar: 'avatar4.jpg',
        },
      },
    },
    {
      email: 'user4@email.com',
      password: Helpers.hash(password),
      username: 'user4',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Ana',
          lastName: 'Ramírez',
          phone: '444444444',
          address: 'Calle 4',
          avatar: 'avatar5.jpg',
        },
      },
    },
    {
      email: 'user5@email.com',
      password: Helpers.hash(password),
      username: 'user5',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Luis',
          lastName: 'Fernández',
          phone: '555555555',
          address: 'Calle 5',
          avatar: 'avatar6.jpg',
        },
      },
    },
    {
      email: 'user6@email.com',
      password: Helpers.hash(password),
      username: 'user6',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Sofía',
          lastName: 'Torres',
          phone: '666666666',
          address: 'Calle 6',
          avatar: 'avatar7.jpg',
        },
      },
    },
    {
      email: 'user7@email.com',
      password: Helpers.hash(password),
      username: 'user7',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Andrés',
          lastName: 'Castro',
          phone: '777777777',
          address: 'Calle 7',
          avatar: 'avatar8.jpg',
        },
      },
    },
    {
      email: 'user8@email.com',
      password: Helpers.hash(password),
      username: 'user8',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Valentina',
          lastName: 'Morales',
          phone: '888888888',
          address: 'Calle 8',
          avatar: 'avatar9.jpg',
        },
      },
    },
    {
      email: 'user9@email.com',
      password: Helpers.hash(password),
      username: 'user9',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Julián',
          lastName: 'Rojas',
          phone: '999999999',
          address: 'Calle 9',
          avatar: 'avatar10.jpg',
        },
      },
    },
    {
      email: 'user10@email.com',
      password: Helpers.hash(password),
      username: 'user10',
      createdById: adminId,
      updatedById: adminId,
      profile: {
        create: {
          name: 'Pedro',
          lastName: 'Perez',
          phone: '1234567895',
          address: 'Calle 9',
          avatar: 'avatar11.jpg',
        },
      },
    },
  ];

  const data =  await Promise.all(
    users.map((data) =>
      prisma.user.create({ data, include: { profile: true } })
    )
  );

  console.log(`✅ Create ${data.length} users`);
}
