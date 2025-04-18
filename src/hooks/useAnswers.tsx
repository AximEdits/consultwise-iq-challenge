
import { useState } from 'react';

export const useAnswers = () => {
  const [answers, setAnswers] = useState<Record<number, number | string>>({});

  const handleAnswer = (questionId: number, answer: number | string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  return {
    answers,
    handleAnswer
  };
};
