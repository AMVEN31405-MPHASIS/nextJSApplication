"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const response_wrapper_1 = require("../shared/response/response-wrapper");
const healthRouter = (0, express_1.Router)();
healthRouter.get('/', (_req, res) => {
    (0, response_wrapper_1.sendSuccess)(res, 'Service is healthy', {
        status: 'ok',
        timestamp: new Date().toISOString()
    }, 200);
});
exports.default = healthRouter;
//# sourceMappingURL=health.route.js.map