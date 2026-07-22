"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validation_middleware_1 = require("../../middleware/validation.middleware");
const distributorProfilingRequest_controller_1 = require("../../modules/distributorProfilingRequest/controllers/distributorProfilingRequest.controller");
const distributorProfilingRequest_repository_1 = require("../../modules/distributorProfilingRequest/repositories/distributorProfilingRequest.repository");
const distributorProfilingRequest_service_1 = require("../../modules/distributorProfilingRequest/services/distributorProfilingRequest.service");
const distributorProfilingRequest_validation_1 = require("../../modules/distributorProfilingRequest/validations/distributorProfilingRequest.validation");
const distributorProfilingRequestModuleRouter = (0, express_1.Router)();
const distributorProfilingRequestRepository = new distributorProfilingRequest_repository_1.DistributorProfilingRequestRepository();
const distributorProfilingRequestService = new distributorProfilingRequest_service_1.DistributorProfilingRequestService(distributorProfilingRequestRepository);
const distributorProfilingRequestController = new distributorProfilingRequest_controller_1.DistributorProfilingRequestController(distributorProfilingRequestService);
distributorProfilingRequestModuleRouter.post('/', auth_middleware_1.authenticateRequest, auth_middleware_1.enforceIdempotency, (0, validation_middleware_1.validateRequest)(distributorProfilingRequest_validation_1.createDistributorProfilingRequestSchema, 'body'), distributorProfilingRequestController.create);
exports.default = distributorProfilingRequestModuleRouter;
//# sourceMappingURL=module.routes.js.map