import { z } from 'zod';

export const questionnaireIdParamSchema = z.object({
  id: z.string().uuid()
});

export const createQuestionnaireSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(1000).optional()
});

export const updateQuestionnaireSchema = z
  .object({
    title: z.string().min(3).max(200).optional(),
    description: z.string().max(1000).optional(),
    isActive: z.boolean().optional()
  })
  .refine((payload) => Object.keys(payload).length > 0, {
    message: 'At least one field is required for update'
  });
