"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClient = exports.disconnectPrisma = void 0;
var prisma_singleton_1 = require("../core/database/prisma.singleton");
Object.defineProperty(exports, "disconnectPrisma", { enumerable: true, get: function () { return prisma_singleton_1.disconnectPrisma; } });
Object.defineProperty(exports, "getPrismaClient", { enumerable: true, get: function () { return prisma_singleton_1.getPrismaClient; } });
//# sourceMappingURL=prisma.js.map