"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const env_1 = require("../config/env");
exports.databaseConfig = {
    provider: 'postgresql',
    url: env_1.env.databaseUrl
};
//# sourceMappingURL=database.js.map