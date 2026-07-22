"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
exports.requestLogger = requestLogger;
function writeLog(level, message, meta) {
    const payload = {
        timestamp: new Date().toISOString(),
        level,
        message,
        ...(meta ? { meta } : {})
    };
    const line = JSON.stringify(payload);
    if (level === 'ERROR') {
        console.error(line);
        return;
    }
    console.log(line);
}
exports.logger = {
    info: (message, meta) => writeLog('INFO', message, meta),
    warn: (message, meta) => writeLog('WARN', message, meta),
    error: (message, meta) => writeLog('ERROR', message, meta),
    debug: (message, meta) => writeLog('DEBUG', message, meta)
};
function requestLogger(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
        const durationMs = Date.now() - start;
        exports.logger.info('HTTP request completed', {
            method: req.method,
            path: req.originalUrl,
            statusCode: res.statusCode,
            durationMs,
            ip: req.ip
        });
    });
    next();
}
//# sourceMappingURL=logger.js.map