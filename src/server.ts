import app from '@/app';
import { env } from '@/config/env';
import { logger } from '@/core/logger/logger';
import { gracefulShutdown } from '@/server/graceful-shutdown';

const server = app.listen(env.port, () => {
  logger.info('Distributor Profiling System backend running', {
    port: env.port,
    environment: env.nodeEnv
  });
});

process.on('SIGINT', async () => {
  server.close(async () => {
    await gracefulShutdown('SIGINT');
  });
});

process.on('SIGTERM', async () => {
  server.close(async () => {
    await gracefulShutdown('SIGTERM');
  });
});
