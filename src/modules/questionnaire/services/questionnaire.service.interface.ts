import type { CreateQuestionnaireDto } from '@/modules/questionnaire/dto/create-questionnaire.dto';
import type { UpdateQuestionnaireDto } from '@/modules/questionnaire/dto/update-questionnaire.dto';
import type {
  QuestionnaireListResult,
  QuestionnaireView
} from '@/modules/questionnaire/types/questionnaire.types';

export interface IQuestionnaireService {
  list(): Promise<QuestionnaireListResult>;
  getById(id: string): Promise<QuestionnaireView | null>;
  create(payload: CreateQuestionnaireDto): Promise<QuestionnaireView>;
  update(id: string, payload: UpdateQuestionnaireDto): Promise<QuestionnaireView | null>;
}
