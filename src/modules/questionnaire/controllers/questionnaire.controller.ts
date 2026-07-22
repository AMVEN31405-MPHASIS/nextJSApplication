import type { NextFunction, Request, Response } from 'express';

import { sendSuccess } from '@/shared/response/response-wrapper';
import type { CreateQuestionnaireDto } from '@/modules/questionnaire/dto/create-questionnaire.dto';
import type { UpdateQuestionnaireDto } from '@/modules/questionnaire/dto/update-questionnaire.dto';
import type { IQuestionnaireService } from '@/modules/questionnaire/services/questionnaire.service.interface';

export class QuestionnaireController {
  constructor(private readonly questionnaireService: IQuestionnaireService) {}

  public list = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.questionnaireService.list();
      sendSuccess(res, 'Questionnaires fetched successfully', result);
    } catch (error) {
      next(error);
    }
  };

  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.questionnaireService.getById(req.params.id);
      sendSuccess(res, 'Questionnaire fetched successfully', result);
    } catch (error) {
      next(error);
    }
  };

  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload = req.body as CreateQuestionnaireDto;
      const result = await this.questionnaireService.create(payload);
      sendSuccess(res, 'Questionnaire created successfully', result, 201);
    } catch (error) {
      next(error);
    }
  };

  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload = req.body as UpdateQuestionnaireDto;
      const result = await this.questionnaireService.update(req.params.id, payload);
      sendSuccess(res, 'Questionnaire updated successfully', result);
    } catch (error) {
      next(error);
    }
  };
}
