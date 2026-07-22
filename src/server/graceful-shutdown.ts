import { disconnectRedis } from '@/core/cache/redis.client';
import { logger } from '@/core/logger/logger';
import { disconnectPrisma } from '@/config/prisma';

export async function gracefulShutdown(signal: string): Promise<void> {
  logger.info('Shutdown signal received', { signal });

  await disconnectRedis();
  await disconnectPrisma();
  process.exit(0);
}
