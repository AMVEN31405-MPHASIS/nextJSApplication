"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DistributorProfilingRequestController = void 0;
const response_wrapper_1 = require("../../../shared/response/response-wrapper");
class DistributorProfilingRequestController {
    distributorProfilingRequestService;
    constructor(distributorProfilingRequestService) {
        this.distributorProfilingRequestService = distributorProfilingRequestService;
    }
    create = async (req, res, next) => {
        try {
            const payload = req.body;
            const result = await this.distributorProfilingRequestService.create(payload);
            (0, response_wrapper_1.sendSuccess)(res, 'Distributor profiling request created successfully', result, 201);
        }
        catch (error) {
            next(error);
        }
    };
}
exports.DistributorProfilingRequestController = DistributorProfilingRequestController;
//# sourceMappingURL=distributorProfilingRequest.controller.js.map