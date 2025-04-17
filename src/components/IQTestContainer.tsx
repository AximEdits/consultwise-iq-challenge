
import React, { useState } from "react";
import StartScreen from "./StartScreen";
import TestScreen from "./TestScreen";
import ThankYouScreen from "./ThankYouScreen";
import { Candidate, TestSubmission } from "@/types/iq-test";
import { questions } from "@/data/questions";
import { useToast } from "@/components/ui/use-toast";

const IQTestContainer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<"start" | "test" | "thankyou">("start");
  const [candidate, setCandidate] = useState<Candidate>({ name: "", age: 0 });
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const { toast } = useToast();

  const handleStartTest = (candidateData: Candidate) => {
    setCandidate(candidateData);
    setCurrentStep("test");
  };

  const handleAnswer = (questionId: number, answerIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }));
  };

  const calculateScore = (): number => {
    let score = 0;
    
    Object.entries(answers).forEach(([questionId, answerIndex]) => {
      const question = questions.find(q => q.id === parseInt(questionId));
      if (question && question.correctAnswer === answerIndex) {
        score++;
      }
    });
    
    return score;
  };

  const handleSubmitTest = () => {
    const score = calculateScore();
    
    const submission: TestSubmission = {
      candidate,
      answers,
      score,
      submittedAt: new Date().toISOString(),
    };

    console.log("Submission data:", submission);

    // This is where we would store data in Supabase and send email
    // For now, we'll show a toast notification
    toast({
      title: "Test submitted",
      description: "Thank you for completing the test.",
    });

    setCurrentStep("thankyou");
  };

  return (
    <div className="min-h-screen flex flex-col bg-consultwise-light">
      {currentStep === "start" && <StartScreen onStart={handleStartTest} />}
      
      {currentStep === "test" && (
        <TestScreen 
          questions={questions} 
          answers={answers}
          onAnswer={handleAnswer}
          onSubmit={handleSubmitTest}
        />
      )}
      
      {currentStep === "thankyou" && <ThankYouScreen />}
    </div>
  );
};

export default IQTestContainer;
