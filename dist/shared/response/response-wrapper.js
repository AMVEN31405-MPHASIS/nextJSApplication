"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSuccess = sendSuccess;
exports.sendError = sendError;
function sendSuccess(res, message, data, statusCode = 200) {
    const payload = {
        success: true,
        message,
        data
    };
    return res.status(statusCode).json(payload);
}
function sendError(res, message, statusCode = 500, errorCode, details) {
    const payload = {
        success: false,
        message,
        ...(errorCode ? { errorCode } : {}),
        ...(details ? { details } : {})
    };
    return res.status(statusCode).json(payload);
}
//# sourceMappingURL=response-wrapper.js.map