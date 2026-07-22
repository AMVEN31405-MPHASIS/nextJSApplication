"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionnaireController = void 0;
const response_wrapper_1 = require("../../../shared/response/response-wrapper");
class QuestionnaireController {
    questionnaireService;
    constructor(questionnaireService) {
        this.questionnaireService = questionnaireService;
    }
    list = async (_req, res, next) => {
        try {
            const result = await this.questionnaireService.list();
            (0, response_wrapper_1.sendSuccess)(res, 'Questionnaires fetched successfully', result);
        }
        catch (error) {
            next(error);
        }
    };
    getById = async (req, res, next) => {
        try {
            const result = await this.questionnaireService.getById(req.params.id);
            (0, response_wrapper_1.sendSuccess)(res, 'Questionnaire fetched successfully', result);
        }
        catch (error) {
            next(error);
        }
    };
    create = async (req, res, next) => {
        try {
            const payload = req.body;
            const result = await this.questionnaireService.create(payload);
            (0, response_wrapper_1.sendSuccess)(res, 'Questionnaire created successfully', result, 201);
        }
        catch (error) {
            next(error);
        }
    };
    update = async (req, res, next) => {
        try {
            const payload = req.body;
            const result = await this.questionnaireService.update(req.params.id, payload);
            (0, response_wrapper_1.sendSuccess)(res, 'Questionnaire updated successfully', result);
        }
        catch (error) {
            next(error);
        }
    };
}
exports.QuestionnaireController = QuestionnaireController;
//# sourceMappingURL=questionnaire.controller.js.map