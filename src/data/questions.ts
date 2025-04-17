
import { Question } from "../types/iq-test";
import { iqQuestions } from "./iq-questions";
import { eqQuestions } from "./eq-questions";
import { culturalQuestions } from "./cultural-questions";

// Export all questions for backwards compatibility
export const questions: Question[] = [
  ...iqQuestions,
  ...eqQuestions,
  ...culturalQuestions
];
