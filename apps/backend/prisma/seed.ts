import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.restaurant.upsert({
    where: { id: 'demo-restaurant' },
    update: {},
    create: {
      id: 'demo-restaurant',
      name: 'Alemdar Restaurant',
      address: 'Sultanahmet, Istanbul',
      phone: '+90 212 555 0000',
      timezone: 'Europe/Istanbul',
      languages: ['tr', 'en', 'ru']
    }
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
