import { getPrismaClient, type TransactionClient } from '@/database';
import type { CreateQuestionnaireDto } from '@/modules/questionnaire/dto/create-questionnaire.dto';
import type { UpdateQuestionnaireDto } from '@/modules/questionnaire/dto/update-questionnaire.dto';
import type {
  QuestionnaireListResult,
  QuestionnaireView
} from '@/modules/questionnaire/types/questionnaire.types';
import type { IQuestionnaireRepository } from '@/modules/questionnaire/repositories/questionnaire.repository.interface';

function mapQuestionnaire(model: {
  id: string;
  title: string;
  description: string | null;
  version: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}): QuestionnaireView {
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

export class QuestionnaireRepository implements IQuestionnaireRepository {
  public async findAll(): Promise<QuestionnaireListResult> {
    const prisma = getPrismaClient();
    const items = await prisma.questionnaire.findMany({
      orderBy: { createdAt: 'desc' },
      take: 25
    });

    return {
      items: items.map(mapQuestionnaire),
      total: items.length
    };
  }

  public async findById(id: string): Promise<QuestionnaireView | null> {
    const prisma = getPrismaClient();
    const questionnaire = await prisma.questionnaire.findUnique({
      where: { id }
    });

    if (!questionnaire) {
      return null;
    }

    return mapQuestionnaire(questionnaire);
  }

  public async create(payload: CreateQuestionnaireDto, tx?: TransactionClient): Promise<QuestionnaireView> {
    const prisma = tx ?? getPrismaClient();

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

  public async update(
    id: string,
    payload: UpdateQuestionnaireDto,
    tx?: TransactionClient
  ): Promise<QuestionnaireView | null> {
    const prisma = tx ?? getPrismaClient();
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
