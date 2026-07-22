import { env } from '@/config/env';

export const databaseConfig = {
  provider: 'postgresql',
  url: env.databaseUrl
} as const;
