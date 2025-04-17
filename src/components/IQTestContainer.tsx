
import React from "react";
import StartScreen from "./StartScreen";
import TestScreen from "./TestScreen";
import ThankYouScreen from "./ThankYouScreen";
import TestTimer from "./TestTimer";
import EmailSettings from "./EmailSettings";
import { useTestState } from "@/hooks/useTestState";

const IQTestContainer: React.FC = () => {
  const {
    currentStep,
    candidate,
    answers,
    timeRemaining,
    timerActive,
    allQuestions,
    sendFullAnswers,
    handleStartTest,
    handleAnswer,
    handleSubmitTest,
    handleRestart,
    handleSendFullAnswersChange
  } = useTestState();

  return (
    <div className="min-h-screen flex flex-col bg-consultwise-light relative overflow-hidden">
      {currentStep === "test" && (
        <div className="fixed top-4 right-4 z-50">
          <TestTimer 
            timeRemaining={timeRemaining} 
            isActive={timerActive}
          />
        </div>
      )}
      
      {currentStep === "start" && <StartScreen onStart={handleStartTest} />}
      
      {currentStep === "test" && allQuestions.length > 0 && (
        <>
          <div className="container mx-auto px-4 py-8 mb-4">
            <EmailSettings 
              sendFullAnswers={sendFullAnswers}
              onChange={handleSendFullAnswersChange}
            />
          </div>
          <TestScreen 
            questions={allQuestions} 
            answers={answers}
            onAnswer={handleAnswer}
            onSubmit={handleSubmitTest}
          />
        </>
      )}
      
      {currentStep === "thankyou" && <ThankYouScreen />}
    </div>
  );
};

export default IQTestContainer;
