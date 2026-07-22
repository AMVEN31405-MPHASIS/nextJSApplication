"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withTransaction = exports.getPrismaClient = exports.disconnectPrisma = void 0;
var prisma_singleton_1 = require("../core/database/prisma.singleton");
Object.defineProperty(exports, "disconnectPrisma", { enumerable: true, get: function () { return prisma_singleton_1.disconnectPrisma; } });
Object.defineProperty(exports, "getPrismaClient", { enumerable: true, get: function () { return prisma_singleton_1.getPrismaClient; } });
var transaction_helper_1 = require("../core/database/transaction.helper");
Object.defineProperty(exports, "withTransaction", { enumerable: true, get: function () { return transaction_helper_1.withTransaction; } });
//# sourceMappingURL=index.js.map