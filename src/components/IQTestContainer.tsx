
import React, { useState, useEffect } from "react";
import StartScreen from "./StartScreen";
import TestScreen from "./TestScreen";
import ThankYouScreen from "./ThankYouScreen";
import ResultsScreen from "./ResultsScreen";
import { Candidate, TestSubmission, Question } from "@/types/iq-test";
import { iqQuestions } from "@/data/iq-questions";
import { eqQuestions } from "@/data/eq-questions";
import { culturalQuestions } from "@/data/cultural-questions";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import TestTimer from "./TestTimer";

const IQTestContainer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<"start" | "test" | "thankyou">("start");
  const [candidate, setCandidate] = useState<Candidate>({ name: "", age: 0, role: "Executive" });
  const [answers, setAnswers] = useState<Record<number, number | string>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(45 * 60); // 45 minutes in seconds
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (candidate.role) {
      // Filter cultural questions for the specific role
      const roleSpecificCulturalQuestions = culturalQuestions.filter(
        q => q.forRoles?.includes(candidate.role)
      );
      
      // Combine all question types
      const combined = [
        ...iqQuestions,
        ...eqQuestions,
        ...roleSpecificCulturalQuestions
      ];
      
      setAllQuestions(combined);
    }
  }, [candidate.role]);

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

  const handleAnswer = (questionId: number, answer: number | string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const calculateScore = (): number => {
    let calculatedScore = 0;
    
    // Only calculate scores for multiple-choice questions with correct answers
    allQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (typeof userAnswer === 'number' && 
          question.responseType === 'multiple-choice' && 
          question.correctAnswer !== undefined &&
          question.correctAnswer === userAnswer) {
        calculatedScore++;
      }
    });
    
    return calculatedScore;
  };

  const handleSubmitTest = async () => {
    setTimerActive(false);
    const calculatedScore = calculateScore();
    const iqQuestionCount = iqQuestions.length;
    const percentage = Math.round((calculatedScore / iqQuestionCount) * 100);
    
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
          candidate_role: candidate.role,
          answers: answers,
          score: calculatedScore,
          total_questions: allQuestions.length,
          iq_score: calculatedScore,
          iq_questions: iqQuestionCount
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
          subject: `Assessment Results for ${candidate.name} (${candidate.role})`,
          name: candidate.name,
          age: candidate.age,
          role: candidate.role,
          score: `${calculatedScore}/${iqQuestionCount} (${percentage}%)`,
          answers: JSON.stringify(answers),
          submittedAt: new Date().toISOString()
        }),
      });
      
      if (response.ok) {
        console.log("Results submitted successfully");
        toast({
          title: "Assessment submitted",
          description: "Thank you for completing the assessment.",
        });
      } else {
        console.error("Failed to submit results");
        toast({
          title: "Submission error",
          description: "There was an error submitting your assessment. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error submitting results:", error);
      toast({
        title: "Submission error",
        description: "There was an error submitting your assessment. Please try again.",
        variant: "destructive",
      });
    }
    
    // Skip results screen and go directly to thank you
    setCurrentStep("thankyou");
  };

  const handleRestart = () => {
    setCurrentStep("start");
    setAnswers({});
    setCandidate({ name: "", age: 0, role: "Executive" });
    setTimeRemaining(45 * 60);
    setTimerActive(false);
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
        <TestScreen 
          questions={allQuestions} 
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
