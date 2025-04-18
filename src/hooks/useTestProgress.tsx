
import { useState, useEffect } from 'react';
import { Question } from "@/types/iq-test";
import { iqQuestions } from "@/data/iq-questions";
import { eqQuestions } from "@/data/eq-questions";
import { culturalQuestions } from "@/data/cultural-questions";

export const useTestProgress = (candidateRole: string) => {
  const [currentStep, setCurrentStep] = useState<"start" | "test" | "thankyou">("start");
  const [timeRemaining, setTimeRemaining] = useState<number>(30 * 60);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);

  useEffect(() => {
    if (candidateRole) {
      const iqQuestionsToInclude = iqQuestions.slice(0, 15);
      const eqQuestionsToInclude = eqQuestions;
      const roleSpecificCulturalQuestions = culturalQuestions
        .filter(q => q.forRoles?.includes(candidateRole as any))
        .slice(0, 12);
      
      setAllQuestions([
        ...iqQuestionsToInclude,
        ...eqQuestionsToInclude,
        ...roleSpecificCulturalQuestions
      ]);
    }
  }, [candidateRole]);

  useEffect(() => {
    if (!timerActive) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive]);

  return {
    currentStep,
    setCurrentStep,
    timeRemaining,
    setTimeRemaining,
    timerActive,
    setTimerActive,
    allQuestions
  };
};
