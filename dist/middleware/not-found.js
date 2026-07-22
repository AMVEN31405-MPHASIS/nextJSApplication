"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = notFoundHandler;
const app_error_1 = require("../core/errors/app-error");
function notFoundHandler(req, _res, next) {
    next(new app_error_1.NotFoundError(`Route not found: ${req.originalUrl}`));
}
//# sourceMappingURL=not-found.js.map