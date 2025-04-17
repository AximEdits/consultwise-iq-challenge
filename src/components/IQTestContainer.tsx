
import React, { useState, useEffect } from "react";
import StartScreen from "./StartScreen";
import TestScreen from "./TestScreen";
import ThankYouScreen from "./ThankYouScreen";
import { Candidate, TestSubmission } from "@/types/iq-test";
import { questions } from "@/data/questions";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "./ui/button";
import FloatingElements from "./FloatingElements";
import TestTimer from "./TestTimer";

const IQTestContainer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<"start" | "test" | "thankyou">("start");
  const [candidate, setCandidate] = useState<Candidate>({ name: "", age: 0 });
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(20 * 60); // 20 minutes in seconds
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!timerActive) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive]);

  const handleStartTest = (candidateData: Candidate) => {
    setCandidate(candidateData);
    setCurrentStep("test");
    setTimerActive(true);
  };

  const handleAnswer = (questionId: number, answerIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }));
  };

  const calculateScore = (): number => {
    let calculatedScore = 0;
    
    Object.entries(answers).forEach(([questionId, answerIndex]) => {
      const question = questions.find(q => q.id === parseInt(questionId));
      if (question && question.correctAnswer === answerIndex) {
        calculatedScore++;
      }
    });
    
    return calculatedScore;
  };

  const handleSubmitTest = async () => {
    setTimerActive(false);
    const calculatedScore = calculateScore();
    const percentage = Math.round((calculatedScore / questions.length) * 100);
    
    const submission: TestSubmission = {
      candidate,
      answers,
      score: calculatedScore,
      submittedAt: new Date().toISOString(),
    };

    console.log("Submission data:", submission);

    try {
      // Save to Supabase
      const { error: supabaseError } = await supabase
        .from('iq_test_submissions')
        .insert({
          candidate_name: candidate.name,
          candidate_age: candidate.age,
          answers: answers,
          score: calculatedScore,
          total_questions: questions.length,
        });

      if (supabaseError) {
        console.error("Supabase insert error:", supabaseError);
        toast({
          title: "Database error",
          description: "Could not save your test results to the database.",
          variant: "destructive",
        });
      } else {
        console.log("Test results saved to database successfully");
      }

      // Send email with test results
      const response = await fetch("https://formspree.io/f/mvgknjap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject: `IQ Test Results for ${candidate.name}`,
          name: candidate.name,
          age: candidate.age,
          score: `${calculatedScore}/${questions.length} (${percentage}%)`,
          answers: JSON.stringify(answers),
          submittedAt: new Date().toISOString()
        }),
      });
      
      if (response.ok) {
        console.log("Results submitted successfully");
        toast({
          title: "Test submitted",
          description: "Thank you for completing the test.",
        });
      } else {
        console.error("Failed to submit results");
        toast({
          title: "Submission error",
          description: "There was an error submitting your test. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error submitting results:", error);
      toast({
        title: "Submission error",
        description: "There was an error submitting your test. Please try again.",
        variant: "destructive",
      });
    }
    
    // Skip results screen and go directly to thank you
    setCurrentStep("thankyou");
  };

  const handleRestart = () => {
    setCurrentStep("start");
    setAnswers({});
    setCandidate({ name: "", age: 0 });
    setTimeRemaining(30 * 60);
    setTimerActive(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-consultwise-light relative overflow-hidden">
      <FloatingElements />
      
      {currentStep === "test" && (
        <div className="fixed top-4 right-4 z-50">
          <TestTimer 
            timeRemaining={timeRemaining} 
            isActive={timerActive}
          />
        </div>
      )}
      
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
