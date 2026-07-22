"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.crmModuleRouter = exports.crmValidationSchema = exports.CrmRepository = exports.CrmService = exports.CrmController = void 0;
var crm_controller_1 = require("./controllers/crm.controller");
Object.defineProperty(exports, "CrmController", { enumerable: true, get: function () { return crm_controller_1.CrmController; } });
var crm_service_1 = require("./services/crm.service");
Object.defineProperty(exports, "CrmService", { enumerable: true, get: function () { return crm_service_1.CrmService; } });
var crm_repository_1 = require("./repositories/crm.repository");
Object.defineProperty(exports, "CrmRepository", { enumerable: true, get: function () { return crm_repository_1.CrmRepository; } });
var crm_validation_1 = require("./validations/crm.validation");
Object.defineProperty(exports, "crmValidationSchema", { enumerable: true, get: function () { return crm_validation_1.crmValidationSchema; } });
var module_routes_1 = require("./module.routes");
Object.defineProperty(exports, "crmModuleRouter", { enumerable: true, get: function () { return __importDefault(module_routes_1).default; } });
//# sourceMappingURL=index.js.map