"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gracefulShutdown = gracefulShutdown;
const redis_client_1 = require("../core/cache/redis.client");
const logger_1 = require("../core/logger/logger");
const prisma_1 = require("../config/prisma");
async function gracefulShutdown(signal) {
    logger_1.logger.info('Shutdown signal received', { signal });
    await (0, redis_client_1.disconnectRedis)();
    await (0, prisma_1.disconnectPrisma)();
    process.exit(0);
}
//# sourceMappingURL=graceful-shutdown.js.map