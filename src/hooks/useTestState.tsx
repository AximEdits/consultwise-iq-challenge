
import { useCandidate } from './useCandidate';
import { useTestProgress } from './useTestProgress';
import { useAnswers } from './useAnswers';
import { useTestSubmission } from './useTestSubmission';
import { Candidate } from "@/types/iq-test";

export const useTestState = () => {
  const { candidate, setCandidate } = useCandidate();
  const { currentStep, setCurrentStep, timeRemaining, timerActive, setTimerActive, allQuestions } = useTestProgress(candidate.role);
  const { answers, handleAnswer } = useAnswers();
  const { submitTest } = useTestSubmission();

  const handleStartTest = (candidateData: Candidate) => {
    setCandidate(candidateData);
    setCurrentStep("test");
    setTimerActive(true);
  };

  const handleSubmitTest = async (sendFullAnswers: boolean = true) => {
    setTimerActive(false);
    const success = await submitTest(candidate, answers, allQuestions, sendFullAnswers);
    if (success) {
      setCurrentStep("thankyou");
    }
    return success; // Explicitly return the success value to match our usage
  };

  return {
    currentStep,
    candidate,
    answers,
    timeRemaining,
    timerActive,
    allQuestions,
    handleStartTest,
    handleAnswer,
    handleSubmitTest,
  };
};
