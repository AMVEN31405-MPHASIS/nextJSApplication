"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const logger_1 = require("./core/logger/logger");
const rate_limiter_1 = require("./core/security/rate-limiter");
const error_handler_1 = require("./middleware/error-handler");
const not_found_1 = require("./middleware/not-found");
const routes_1 = __importDefault(require("./routes"));
const app = (0, express_1.default)();
app.use(logger_1.requestLogger);
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use(rate_limiter_1.apiRateLimiter);
app.use(routes_1.default);
app.use(not_found_1.notFoundHandler);
app.use(error_handler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map