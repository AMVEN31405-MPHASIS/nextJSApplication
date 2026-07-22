import { withTransaction } from '@/database';
import { AppError } from '@/errors';
import type { CreateQuestionnaireDto } from '@/modules/questionnaire/dto/create-questionnaire.dto';
import type { UpdateQuestionnaireDto } from '@/modules/questionnaire/dto/update-questionnaire.dto';
import type { IQuestionnaireRepository } from '@/modules/questionnaire/repositories/questionnaire.repository.interface';
import type {
  QuestionnaireListResult,
  QuestionnaireView
} from '@/modules/questionnaire/types/questionnaire.types';
import type { IQuestionnaireService } from '@/modules/questionnaire/services/questionnaire.service.interface';

export class QuestionnaireService implements IQuestionnaireService {
  constructor(private readonly repository: IQuestionnaireRepository) {}

  public async list(): Promise<QuestionnaireListResult> {
    return this.repository.findAll();
  }

  public async getById(id: string): Promise<QuestionnaireView | null> {
    return this.repository.findById(id);
  }

  public async create(payload: CreateQuestionnaireDto): Promise<QuestionnaireView> {
    return withTransaction(async (tx) => this.repository.create(payload, tx));
  }

  public async update(id: string, payload: UpdateQuestionnaireDto): Promise<QuestionnaireView | null> {
    const updated = await withTransaction(async (tx) => this.repository.update(id, payload, tx));

    if (!updated) {
      throw new AppError('Questionnaire not found', 404, 'QUESTIONNAIRE_NOT_FOUND');
    }

    return updated;
  }
}
