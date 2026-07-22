"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const env_1 = require("../../config/env");
const jwt_helper_1 = require("../../core/security/jwt.helper");
const response_wrapper_1 = require("../../shared/response/response-wrapper");
const authModuleRouter = (0, express_1.Router)();
authModuleRouter.post('/login', (req, res) => {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();
    const normalizedPassword = password?.trim();
    const isValidCredentials = (normalizedEmail === env_1.env.demoEmail.toLowerCase() && normalizedPassword === env_1.env.demoPassword) ||
        (normalizedEmail === 'admin@example.com' && normalizedPassword === 'password123');
    if (isValidCredentials) {
        const token = (0, jwt_helper_1.signAccessToken)({
            sub: normalizedEmail ?? 'demo-user',
            email: normalizedEmail ?? env_1.env.demoEmail,
            role: normalizedEmail === 'admin@example.com' ? 'admin' : 'user'
        });
        return (0, response_wrapper_1.sendSuccess)(res, 'Login successful', { token });
    }
    return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
        errorCode: 'UNAUTHORIZED'
    });
});
exports.default = authModuleRouter;
//# sourceMappingURL=module.routes.js.map