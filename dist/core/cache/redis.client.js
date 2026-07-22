"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRedisClient = getRedisClient;
exports.disconnectRedis = disconnectRedis;
const ioredis_1 = __importDefault(require("ioredis"));
const env_1 = require("../../config/env");
const logger_1 = require("../../core/logger/logger");
let redisClient = null;
function getRedisClient() {
    if (redisClient) {
        return redisClient;
    }
    if (env_1.env.redisUrl) {
        redisClient = new ioredis_1.default(env_1.env.redisUrl, { lazyConnect: true });
    }
    else {
        const options = {
            host: env_1.env.redisHost,
            port: env_1.env.redisPort,
            db: env_1.env.redisDb,
            lazyConnect: true,
            maxRetriesPerRequest: 2
        };
        if (env_1.env.redisPassword) {
            options.password = env_1.env.redisPassword;
        }
        redisClient = new ioredis_1.default(options);
    }
    redisClient.on('connect', () => {
        logger_1.logger.info('Redis connected');
    });
    redisClient.on('error', (error) => {
        logger_1.logger.error('Redis connection error', { error: error.message });
    });
    return redisClient;
}
async function disconnectRedis() {
    if (redisClient) {
        await redisClient.quit();
        redisClient = null;
    }
}
//# sourceMappingURL=redis.client.js.map