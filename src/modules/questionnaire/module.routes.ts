import { Router } from 'express';

import { validateRequest } from '@/middleware/validation.middleware';
import { QuestionnaireController } from '@/modules/questionnaire/controllers/questionnaire.controller';
import { QuestionnaireRepository } from '@/modules/questionnaire/repositories/questionnaire.repository';
import { QuestionnaireService } from '@/modules/questionnaire/services/questionnaire.service';
import {
  createQuestionnaireSchema,
  questionnaireIdParamSchema,
  updateQuestionnaireSchema
} from '@/modules/questionnaire/validations/questionnaire.validation';

const questionnaireModuleRouter = Router();

const questionnaireRepository = new QuestionnaireRepository();
const questionnaireService = new QuestionnaireService(questionnaireRepository);
const questionnaireController = new QuestionnaireController(questionnaireService);

questionnaireModuleRouter.get('/', questionnaireController.list);
questionnaireModuleRouter.get(
  '/:id',
  validateRequest(questionnaireIdParamSchema, 'params'),
  questionnaireController.getById
);
questionnaireModuleRouter.post(
  '/',
  validateRequest(createQuestionnaireSchema, 'body'),
  questionnaireController.create
);
questionnaireModuleRouter.patch(
  '/:id',
  validateRequest(questionnaireIdParamSchema, 'params'),
  validateRequest(updateQuestionnaireSchema, 'body'),
  questionnaireController.update
);

export default questionnaireModuleRouter;
