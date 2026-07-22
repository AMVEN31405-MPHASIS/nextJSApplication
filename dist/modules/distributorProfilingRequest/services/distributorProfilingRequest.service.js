"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DistributorProfilingRequestService = void 0;
const database_1 = require("../../../database");
class DistributorProfilingRequestService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async create(payload) {
        return (0, database_1.withTransaction)(async (tx) => this.repository.create(payload, tx));
    }
}
exports.DistributorProfilingRequestService = DistributorProfilingRequestService;
//# sourceMappingURL=distributorProfilingRequest.service.js.map