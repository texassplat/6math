export interface Problem {
  id: string;
  type: 'basic' | 'word' | 'numberline';
  operation: 'addition' | 'subtraction' | 'multiplication' | 'division';
  expression: string;
  answer: number;
  context?: string;
  units?: string;
  requiresNumberSentence?: boolean;
  correctNumberSentence?: string;
  explanation?: string;
  numberSentenceExplanation?: string;
  numberLineData?: {
    start: number;
    jumps: number[];
    end: number;
  };
}

export interface UserAnswer {
  problemId: string;
  userAnswer: string;
  numberSentence?: string;
  isCorrect: boolean;
  isNumberSentenceCorrect?: boolean;
  timestamp: number;
}