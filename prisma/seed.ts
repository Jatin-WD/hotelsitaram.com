import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Deliberately empty: production property data must be entered through /setup.
  // This command only verifies that Prisma can connect to the configured database.
  await prisma.$queryRaw`SELECT 1`;
  console.log("Database connection verified. No production seed data was inserted.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());
