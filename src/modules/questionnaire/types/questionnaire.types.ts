export interface QuestionnaireView {
  id: string;
  title: string;
  description?: string;
  version: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionnaireListResult {
  items: QuestionnaireView[];
  total: number;
}
