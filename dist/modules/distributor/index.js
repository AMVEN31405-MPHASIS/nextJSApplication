"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.distributorModuleRouter = exports.distributorValidationSchema = exports.DistributorRepository = exports.DistributorService = exports.DistributorController = void 0;
var distributor_controller_1 = require("./controllers/distributor.controller");
Object.defineProperty(exports, "DistributorController", { enumerable: true, get: function () { return distributor_controller_1.DistributorController; } });
var distributor_service_1 = require("./services/distributor.service");
Object.defineProperty(exports, "DistributorService", { enumerable: true, get: function () { return distributor_service_1.DistributorService; } });
var distributor_repository_1 = require("./repositories/distributor.repository");
Object.defineProperty(exports, "DistributorRepository", { enumerable: true, get: function () { return distributor_repository_1.DistributorRepository; } });
var distributor_validation_1 = require("./validations/distributor.validation");
Object.defineProperty(exports, "distributorValidationSchema", { enumerable: true, get: function () { return distributor_validation_1.distributorValidationSchema; } });
var module_routes_1 = require("./module.routes");
Object.defineProperty(exports, "distributorModuleRouter", { enumerable: true, get: function () { return __importDefault(module_routes_1).default; } });
//# sourceMappingURL=index.js.map