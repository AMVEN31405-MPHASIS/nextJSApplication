"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validation_middleware_1 = require("../../middleware/validation.middleware");
const questionnaire_controller_1 = require("../../modules/questionnaire/controllers/questionnaire.controller");
const questionnaire_repository_1 = require("../../modules/questionnaire/repositories/questionnaire.repository");
const questionnaire_service_1 = require("../../modules/questionnaire/services/questionnaire.service");
const questionnaire_validation_1 = require("../../modules/questionnaire/validations/questionnaire.validation");
const questionnaireModuleRouter = (0, express_1.Router)();
const questionnaireRepository = new questionnaire_repository_1.QuestionnaireRepository();
const questionnaireService = new questionnaire_service_1.QuestionnaireService(questionnaireRepository);
const questionnaireController = new questionnaire_controller_1.QuestionnaireController(questionnaireService);
questionnaireModuleRouter.get('/', questionnaireController.list);
questionnaireModuleRouter.get('/:id', (0, validation_middleware_1.validateRequest)(questionnaire_validation_1.questionnaireIdParamSchema, 'params'), questionnaireController.getById);
questionnaireModuleRouter.post('/', (0, validation_middleware_1.validateRequest)(questionnaire_validation_1.createQuestionnaireSchema, 'body'), questionnaireController.create);
questionnaireModuleRouter.patch('/:id', (0, validation_middleware_1.validateRequest)(questionnaire_validation_1.questionnaireIdParamSchema, 'params'), (0, validation_middleware_1.validateRequest)(questionnaire_validation_1.updateQuestionnaireSchema, 'body'), questionnaireController.update);
exports.default = questionnaireModuleRouter;
//# sourceMappingURL=module.routes.js.map