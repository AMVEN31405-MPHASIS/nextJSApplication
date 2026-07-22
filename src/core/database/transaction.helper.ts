import { Prisma, type PrismaClient } from '@prisma/client';

import { getPrismaClient } from '@/core/database/prisma.singleton';

export type TransactionClient = Prisma.TransactionClient;
export type TransactionOptions = {
  maxWait?: number;
  timeout?: number;
};

export async function withTransaction<T>(
  operation: (tx: TransactionClient) => Promise<T>,
  options?: TransactionOptions,
  prismaClient?: PrismaClient
): Promise<T> {
  const client = prismaClient ?? getPrismaClient();

  return client.$transaction(async (tx: TransactionClient) => operation(tx), options);
}
