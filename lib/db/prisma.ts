import { PrismaClient } from '@prisma/client';
import path from 'path';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

const dbPath = path.join(process.cwd(), 'prisma', 'dev.db');
const datasourceUrl = `file:${dbPath.replace(/\\/g, '/')}`;

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    datasourceUrl,
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
