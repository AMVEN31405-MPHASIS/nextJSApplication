"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionnaireService = void 0;
const database_1 = require("../../../database");
const errors_1 = require("../../../errors");
class QuestionnaireService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async list() {
        return this.repository.findAll();
    }
    async getById(id) {
        return this.repository.findById(id);
    }
    async create(payload) {
        return (0, database_1.withTransaction)(async (tx) => this.repository.create(payload, tx));
    }
    async update(id, payload) {
        const updated = await (0, database_1.withTransaction)(async (tx) => this.repository.update(id, payload, tx));
        if (!updated) {
            throw new errors_1.AppError('Questionnaire not found', 404, 'QUESTIONNAIRE_NOT_FOUND');
        }
        return updated;
    }
}
exports.QuestionnaireService = QuestionnaireService;
//# sourceMappingURL=questionnaire.service.js.map