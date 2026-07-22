"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const logger_1 = require("./core/logger/logger");
const graceful_shutdown_1 = require("./server/graceful-shutdown");
const server = app_1.default.listen(env_1.env.port, () => {
    logger_1.logger.info('Distributor Profiling System backend running', {
        port: env_1.env.port,
        environment: env_1.env.nodeEnv
    });
});
process.on('SIGINT', async () => {
    server.close(async () => {
        await (0, graceful_shutdown_1.gracefulShutdown)('SIGINT');
    });
});
process.on('SIGTERM', async () => {
    server.close(async () => {
        await (0, graceful_shutdown_1.gracefulShutdown)('SIGTERM');
    });
});
//# sourceMappingURL=server.js.map