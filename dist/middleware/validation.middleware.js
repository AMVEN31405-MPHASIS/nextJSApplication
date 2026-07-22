"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = validateRequest;
const zod_1 = require("zod");
const app_error_1 = require("../core/errors/app-error");
function validateRequest(schema, target = 'body') {
    return (req, _res, next) => {
        try {
            schema.parse(req[target]);
            next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                next(new app_error_1.ValidationError('Request validation failed', error.flatten()));
                return;
            }
            next(error);
        }
    };
}
//# sourceMappingURL=validation.middleware.js.map