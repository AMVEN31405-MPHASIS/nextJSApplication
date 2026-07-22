"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withTransaction = withTransaction;
const prisma_singleton_1 = require("../../core/database/prisma.singleton");
async function withTransaction(operation, options, prismaClient) {
    const client = prismaClient ?? (0, prisma_singleton_1.getPrismaClient)();
    return client.$transaction(async (tx) => operation(tx), options);
}
//# sourceMappingURL=transaction.helper.js.map