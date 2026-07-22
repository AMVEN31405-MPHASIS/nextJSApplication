"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const module_routes_1 = __importDefault(require("../modules/auth/module.routes"));
const module_routes_2 = __importDefault(require("../modules/crm/module.routes"));
const module_routes_3 = __importDefault(require("../modules/distributor/module.routes"));
const module_routes_4 = __importDefault(require("../modules/distributorProfilingRequest/module.routes"));
const module_routes_5 = __importDefault(require("../modules/master/module.routes"));
const module_routes_6 = __importDefault(require("../modules/questionnaire/module.routes"));
const module_routes_7 = __importDefault(require("../modules/response/module.routes"));
const health_route_1 = __importDefault(require("../routes/health.route"));
const router = (0, express_1.Router)();
const v1Router = (0, express_1.Router)();
const API_VERSION_PREFIX = '/api/v1';
v1Router.use('/health', health_route_1.default);
v1Router.use('/auth', module_routes_1.default);
v1Router.use('/distributors', module_routes_3.default);
v1Router.use('/responses', module_routes_7.default);
v1Router.use('/masters', module_routes_5.default);
v1Router.use('/crm', module_routes_2.default);
v1Router.use('/questionnaires', module_routes_6.default);
v1Router.use('/distributor-profiling-requests', module_routes_4.default);
router.use(API_VERSION_PREFIX, v1Router);
router.use('/api/distributor-profiling-requests', module_routes_4.default);
exports.default = router;
//# sourceMappingURL=index.js.map