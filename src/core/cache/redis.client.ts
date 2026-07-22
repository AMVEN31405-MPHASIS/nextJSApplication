import Redis, { type RedisOptions } from 'ioredis';

import { env } from '@/config/env';
import { logger } from '@/core/logger/logger';

let redisClient: Redis | null = null;

export function getRedisClient(): Redis {
  if (redisClient) {
    return redisClient;
  }

  if (env.redisUrl) {
    redisClient = new Redis(env.redisUrl, { lazyConnect: true });
  } else {
    const options: RedisOptions = {
      host: env.redisHost,
      port: env.redisPort,
      db: env.redisDb,
      lazyConnect: true,
      maxRetriesPerRequest: 2
    };

    if (env.redisPassword) {
      options.password = env.redisPassword;
    }

    redisClient = new Redis(options);
  }

  redisClient.on('connect', () => {
    logger.info('Redis connected');
  });

  redisClient.on('error', (error) => {
    logger.error('Redis connection error', { error: error.message });
  });

  return redisClient;
}

export async function disconnectRedis(): Promise<void> {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
  }
}
