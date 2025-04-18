
import React from "react";
import StartScreen from "./StartScreen";
import TestScreen from "./TestScreen";
import ThankYouScreen from "./ThankYouScreen";
import TestTimer from "./TestTimer";
import { useTestState } from "@/hooks/useTestState";
import EmailSettings from "./EmailSettings";
import { useState } from "react";

const IQTestContainer: React.FC = () => {
  const [sendFullAnswers, setSendFullAnswers] = useState(true);
  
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
    console.log("Starting test completion process");
    console.log("Email settings:", { sendFullAnswers });
    await handleSubmitTest(sendFullAnswers);
    console.log("Test submission process completed");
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
        <>
          <div className="container mx-auto px-4">
            <EmailSettings 
              sendFullAnswers={sendFullAnswers} 
              onChange={setSendFullAnswers} 
            />
          </div>
          <TestScreen 
            questions={allQuestions} 
            answers={answers}
            onAnswer={handleAnswer}
            onSubmit={handleTestCompletion}
          />
        </>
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
