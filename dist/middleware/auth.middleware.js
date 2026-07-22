"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateRequest = authenticateRequest;
exports.enforceIdempotency = enforceIdempotency;
const app_error_1 = require("../core/errors/app-error");
const security_1 = require("../security");
const idempotencyStore = new Map();
const IDEMPOTENCY_TTL_MS = 24 * 60 * 60 * 1000;
function pruneExpiredEntries() {
    const now = Date.now();
    for (const [key, entry] of idempotencyStore.entries()) {
        if (entry.expiresAt <= now) {
            idempotencyStore.delete(key);
        }
    }
}
function authenticateRequest(req, _res, next) {
    const authHeader = req.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
        next(new app_error_1.UnauthorizedError('Authorization token is required'));
        return;
    }
    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) {
        next(new app_error_1.UnauthorizedError('Authorization token is required'));
        return;
    }
    try {
        req.user = (0, security_1.verifyAccessToken)(token);
        next();
    }
    catch (error) {
        next(error);
    }
}
function enforceIdempotency(req, res, next) {
    const idempotencyKey = req.get('Idempotency-Key') ?? req.get('x-idempotency-key');
    if (!idempotencyKey) {
        next();
        return;
    }
    pruneExpiredEntries();
    const existingEntry = idempotencyStore.get(idempotencyKey);
    if (existingEntry) {
        if (existingEntry.state === 'pending') {
            next(new app_error_1.ConflictError('Idempotency key is already being processed'));
            return;
        }
        res.status(existingEntry.statusCode).json(existingEntry.body);
        return;
    }
    const entry = {
        state: 'pending',
        statusCode: 200,
        body: {},
        expiresAt: Date.now() + IDEMPOTENCY_TTL_MS
    };
    idempotencyStore.set(idempotencyKey, entry);
    const originalJson = res.json.bind(res);
    const originalSend = res.send.bind(res);
    res.json = ((body) => {
        entry.statusCode = res.statusCode || 200;
        entry.body = body;
        entry.state = 'completed';
        return originalJson(body);
    });
    res.send = ((body) => {
        entry.statusCode = res.statusCode || 200;
        entry.body = body;
        entry.state = 'completed';
        return originalSend(body);
    });
    res.on('finish', () => {
        if (entry.state === 'pending') {
            entry.statusCode = res.statusCode || 200;
            entry.state = 'completed';
        }
    });
    next();
}
//# sourceMappingURL=auth.middleware.js.map