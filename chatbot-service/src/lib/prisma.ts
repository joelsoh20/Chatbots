import { PrismaClient } from "@prisma/client";
import { config } from 'dotenv'

config()

export const prisma = new PrismaClient({
  log: ["query", "error", "warn"],
  datasources: {
    db: {
      url: process.env.DATABASE_URL!,
    },
  },
});

console.log('DATABASE_URL:', process.env.DATABASE_URL);