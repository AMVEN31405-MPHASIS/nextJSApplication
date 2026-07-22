"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateQuestionnaireSchema = exports.createQuestionnaireSchema = exports.questionnaireIdParamSchema = void 0;
const zod_1 = require("zod");
exports.questionnaireIdParamSchema = zod_1.z.object({
    id: zod_1.z.string().uuid()
});
exports.createQuestionnaireSchema = zod_1.z.object({
    title: zod_1.z.string().min(3).max(200),
    description: zod_1.z.string().max(1000).optional()
});
exports.updateQuestionnaireSchema = zod_1.z
    .object({
    title: zod_1.z.string().min(3).max(200).optional(),
    description: zod_1.z.string().max(1000).optional(),
    isActive: zod_1.z.boolean().optional()
})
    .refine((payload) => Object.keys(payload).length > 0, {
    message: 'At least one field is required for update'
});
//# sourceMappingURL=questionnaire.validation.js.map