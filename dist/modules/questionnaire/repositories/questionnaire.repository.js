"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionnaireRepository = void 0;
const database_1 = require("../../../database");
function mapQuestionnaire(model) {
    return {
        id: model.id,
        title: model.title,
        description: model.description ?? undefined,
        version: model.version,
        isActive: model.isActive,
        createdAt: model.createdAt.toISOString(),
        updatedAt: model.updatedAt.toISOString()
    };
}
class QuestionnaireRepository {
    async findAll() {
        const prisma = (0, database_1.getPrismaClient)();
        const items = await prisma.questionnaire.findMany({
            orderBy: { createdAt: 'desc' },
            take: 25
        });
        return {
            items: items.map(mapQuestionnaire),
            total: items.length
        };
    }
    async findById(id) {
        const prisma = (0, database_1.getPrismaClient)();
        const questionnaire = await prisma.questionnaire.findUnique({
            where: { id }
        });
        if (!questionnaire) {
            return null;
        }
        return mapQuestionnaire(questionnaire);
    }
    async create(payload, tx) {
        const prisma = tx ?? (0, database_1.getPrismaClient)();
        // Dummy persistence example to demonstrate architecture layers.
        const questionnaire = await prisma.questionnaire.create({
            data: {
                title: payload.title,
                description: payload.description,
                version: 1,
                isActive: true
            }
        });
        return mapQuestionnaire(questionnaire);
    }
    async update(id, payload, tx) {
        const prisma = tx ?? (0, database_1.getPrismaClient)();
        const exists = await prisma.questionnaire.findUnique({ where: { id } });
        if (!exists) {
            return null;
        }
        // Dummy update example for wiring demonstration only.
        const questionnaire = await prisma.questionnaire.update({
            where: { id },
            data: {
                title: payload.title,
                description: payload.description,
                isActive: payload.isActive
            }
        });
        return mapQuestionnaire(questionnaire);
    }
}
exports.QuestionnaireRepository = QuestionnaireRepository;
//# sourceMappingURL=questionnaire.repository.js.map