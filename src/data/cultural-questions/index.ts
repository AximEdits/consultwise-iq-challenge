
import { Question } from "@/types/iq-test";
import { executiveCulturalQuestions } from "./executive-questions";
import { leadCulturalQuestions } from "./lead-questions";
import { managerCulturalQuestions } from "./manager-questions";
import { sharedCulturalQuestions } from "./shared-questions";

/**
 * Combined cultural questions from all role-specific files
 */
export const culturalQuestions: Question[] = [
  ...executiveCulturalQuestions,
  ...leadCulturalQuestions,
  ...managerCulturalQuestions,
  ...sharedCulturalQuestions
];
