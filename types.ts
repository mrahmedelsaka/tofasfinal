
export interface Question {
  id: number;
  group: string;
  text: string;
  code?: string;
  options: string[];
  correctAnswer: number;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  userAnswers: number[];
  studentName: string;
  timeTaken: number;
}
