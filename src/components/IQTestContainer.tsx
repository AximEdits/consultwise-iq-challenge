
import React, { useState } from "react";
import StartScreen from "./StartScreen";
import TestScreen from "./TestScreen";
import ThankYouScreen from "./ThankYouScreen";
import ResultsScreen from "./ResultsScreen";
import TestTimer from "./TestTimer";
import EmailSettings from "./EmailSettings";
import { useTestState } from "@/hooks/useTestState";
import { iqQuestions } from "@/data/iq-questions";
import { eqQuestions } from "@/data/eq-questions";
import { culturalQuestions } from "@/data/cultural-questions";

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
  
  const [showResults, setShowResults] = useState(false);
  
  // Calculate scores for each category
  const calculateScores = () => {
    let totalScore = 0;
    let iqScore = 0;
    let eqScore = 0;
    let culturalScore = 0;
    
    // IQ questions
    const answeredIqQuestions = iqQuestions.filter(q => answers[q.id] !== undefined).length;
    iqQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (typeof userAnswer === 'number' && 
          question.correctAnswer !== undefined &&
          question.correctAnswer === userAnswer) {
        totalScore++;
        iqScore++;
      }
    });
    
    // EQ questions
    const answeredEqQuestions = eqQuestions.filter(q => answers[q.id] !== undefined).length;
    eqQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (typeof userAnswer === 'number' && 
          question.correctAnswer !== undefined &&
          question.correctAnswer === userAnswer) {
        totalScore++;
        eqScore++;
      }
    });
    
    // Cultural questions
    const relevantCulturalQuestions = culturalQuestions.filter(q => 
      q.forRoles?.includes(candidate.role) && answers[q.id] !== undefined
    );
    const answeredCulturalQuestions = relevantCulturalQuestions.length;
    
    relevantCulturalQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (typeof userAnswer === 'number' && 
          question.correctAnswer !== undefined &&
          question.correctAnswer === userAnswer) {
        totalScore++;
        culturalScore++;
      }
    });
    
    return {
      totalScore,
      totalAnswered: Object.keys(answers).length,
      iqScore,
      iqTotal: answeredIqQuestions,
      eqScore,
      eqTotal: answeredEqQuestions,
      culturalScore,
      culturalTotal: answeredCulturalQuestions
    };
  };
  
  const scores = calculateScores();
  
  const handleViewResults = () => {
    setShowResults(true);
  };
  
  const handleBackToThankYou = () => {
    setShowResults(false);
  };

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
      
      {currentStep === "thankyou" && !showResults && (
        <div className="container mx-auto px-4 py-8">
          <ThankYouScreen />
          <div className="flex justify-center mt-6">
            <Button 
              onClick={handleViewResults} 
              className="bg-consultwise-primary hover:bg-consultwise-secondary"
            >
              View Your Results
            </Button>
          </div>
        </div>
      )}
      
      {currentStep === "thankyou" && showResults && (
        <ResultsScreen 
          score={scores.totalScore}
          totalQuestions={scores.totalAnswered}
          iqScore={scores.iqScore}
          iqTotal={scores.iqTotal}
          eqScore={scores.eqScore}
          eqTotal={scores.eqTotal}
          culturalScore={scores.culturalScore}
          culturalTotal={scores.culturalTotal}
          candidate={candidate}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
};

export default IQTestContainer;

// Missing import for Button component
import { Button } from "@/components/ui/button";
