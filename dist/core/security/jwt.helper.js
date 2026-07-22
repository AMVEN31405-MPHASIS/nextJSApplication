"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signAccessToken = signAccessToken;
exports.verifyAccessToken = verifyAccessToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../../config/env");
const app_error_1 = require("../../core/errors/app-error");
function signAccessToken(payload, options) {
    const signOptions = {
        expiresIn: env_1.env.jwtExpiresIn,
        ...options
    };
    return jsonwebtoken_1.default.sign(payload, env_1.env.jwtSecret, signOptions);
}
function verifyAccessToken(token) {
    try {
        return jsonwebtoken_1.default.verify(token, env_1.env.jwtSecret);
    }
    catch {
        throw new app_error_1.UnauthorizedError('Invalid or expired token');
    }
}
//# sourceMappingURL=jwt.helper.js.map