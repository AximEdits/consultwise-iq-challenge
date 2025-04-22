
export type Role = 'Executive' | 'Lead' | 'Manager';

export interface Question {
  id: number;
  text: string;
  questionType: 'iq' | 'eq' | 'cultural';
  responseType: 'multiple-choice' | 'text';
  options?: string[];
  correctAnswer?: number;
  forRoles?: Role[];
}

export interface Candidate {
  name: string;
  age: number;
  role: Role;
  email?: string;
}

export interface TestSubmission {
  candidate: Candidate;
  answers: Record<number, number | string>;
  score: number;
  submittedAt: string;
}
