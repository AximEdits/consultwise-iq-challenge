
import React from "react";
import StartScreen from "./StartScreen";
import TestScreen from "./TestScreen";
import ThankYouScreen from "./ThankYouScreen";
import TestTimer from "./TestTimer";
import { useTestState } from "@/hooks/useTestState";

const IQTestContainer: React.FC = () => {
  const {
    currentStep,
    candidate,
    answers,
    timeRemaining,
    timerActive,
    allQuestions,
    handleStartTest,
    handleAnswer,
    handleSubmitTest,
  } = useTestState();

  // Handle submission completion
  const handleTestCompletion = async () => {
    const success = await handleSubmitTest();
    if (success) {
      console.log("Test submitted successfully");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white relative overflow-hidden">
      {currentStep === "test" && (
        <div className="fixed top-4 right-4 z-50">
          <TestTimer 
            timeRemaining={timeRemaining} 
            isActive={timerActive}
          />
        </div>
      )}
      
      {currentStep === "start" && (
        <StartScreen onStart={handleStartTest} />
      )}
      
      {currentStep === "test" && allQuestions.length > 0 && (
        <TestScreen 
          questions={allQuestions} 
          answers={answers}
          onAnswer={handleAnswer}
          onSubmit={handleTestCompletion}
        />
      )}
      
      {currentStep === "thankyou" && (
        <div className="container mx-auto px-4 py-8">
          <ThankYouScreen />
        </div>
      )}
    </div>
  );
};

export default IQTestContainer;
