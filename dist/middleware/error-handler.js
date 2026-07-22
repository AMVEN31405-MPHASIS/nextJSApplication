"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const app_error_1 = require("../core/errors/app-error");
const logger_1 = require("../core/logger/logger");
const response_wrapper_1 = require("../shared/response/response-wrapper");
function errorHandler(err, _req, res, _next) {
    void _next;
    const isAppError = err instanceof app_error_1.AppError;
    const statusCode = isAppError ? err.statusCode : 500;
    const errorCode = isAppError ? err.code : 'INTERNAL_SERVER_ERROR';
    const details = isAppError ? err.details : undefined;
    logger_1.logger.error('Request failed', {
        message: err.message,
        stack: err.stack,
        statusCode,
        errorCode
    });
    (0, response_wrapper_1.sendError)(res, err.message || 'Internal Server Error', statusCode, errorCode, details);
}
//# sourceMappingURL=error-handler.js.map