import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.users.findMany();
  console.log("Users retrieved successfully");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
