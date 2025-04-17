
export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Candidate {
  name: string;
  age: number;
}

export interface TestSubmission {
  candidate: Candidate;
  answers: Record<number, number>;
  score: number;
  submittedAt: string;
}
