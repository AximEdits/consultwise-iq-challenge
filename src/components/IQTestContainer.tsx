
import React, { useState } from "react";
import StartScreen from "./StartScreen";
import TestScreen from "./TestScreen";
import ThankYouScreen from "./ThankYouScreen";
import TestTimer from "./TestTimer";
import LatestSubmission from "./LatestSubmission";
import { useTestState } from "@/hooks/useTestState";
import { Button } from "./ui/button";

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
  const [showLatestSubmission, setShowLatestSubmission] = useState(false);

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
        <>
          <StartScreen onStart={handleStartTest} />
          <div className="fixed bottom-4 right-4">
            <Button 
              variant="outline" 
              onClick={() => setShowLatestSubmission(!showLatestSubmission)}
              className="text-xs"
            >
              {showLatestSubmission ? 'Hide Last Submission' : 'Show Last Submission'}
            </Button>
          </div>
          {showLatestSubmission && <LatestSubmission />}
        </>
      )}
      
      {currentStep === "test" && allQuestions.length > 0 && (
        <TestScreen 
          questions={allQuestions} 
          answers={answers}
          onAnswer={handleAnswer}
          onSubmit={handleSubmitTest}
        />
      )}
      
      {currentStep === "thankyou" && (
        <div className="container mx-auto px-4 py-8">
          <ThankYouScreen />
          <div className="mt-8 flex justify-center">
            <Button 
              variant="outline" 
              onClick={() => setShowLatestSubmission(!showLatestSubmission)}
            >
              {showLatestSubmission ? 'Hide Submission Details' : 'View Submission Details'}
            </Button>
          </div>
          {showLatestSubmission && <LatestSubmission />}
        </div>
      )}
    </div>
  );
};

export default IQTestContainer;
