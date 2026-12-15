export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface QuizResultData {
  score: number;
  total: number;
  percentage: number;
  answers: number[];
  completedAt: string;
}
