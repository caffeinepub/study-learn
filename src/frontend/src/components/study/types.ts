export interface StudyPreferences {
  subject: string;
  grade: string;
  topics: string[];
}

export interface StudyQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface StudyAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
}

export interface StudySessionResult {
  subject: string;
  grade: string;
  topics: string[];
  answers: StudyAnswer[];
  correctCount: number;
  totalCount: number;
  accuracyPercent: number;
}
