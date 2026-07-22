import type { TransactionClient } from '@/database';
import type { CreateQuestionnaireDto } from '@/modules/questionnaire/dto/create-questionnaire.dto';
import type { UpdateQuestionnaireDto } from '@/modules/questionnaire/dto/update-questionnaire.dto';
import type {
  QuestionnaireListResult,
  QuestionnaireView
} from '@/modules/questionnaire/types/questionnaire.types';

export interface IQuestionnaireRepository {
  findAll(): Promise<QuestionnaireListResult>;
  findById(id: string): Promise<QuestionnaireView | null>;
  create(payload: CreateQuestionnaireDto, tx?: TransactionClient): Promise<QuestionnaireView>;
  update(id: string, payload: UpdateQuestionnaireDto, tx?: TransactionClient): Promise<QuestionnaireView | null>;
}
