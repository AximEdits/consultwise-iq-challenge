
import { useState, useEffect } from 'react';
import { Candidate, TestSubmission, Question } from "@/types/iq-test";
import { iqQuestions } from "@/data/iq-questions";
import { eqQuestions } from "@/data/eq-questions";
import { culturalQuestions } from "@/data/cultural-questions";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { sendTestResultsEmail } from "@/utils/email-utils";

export const useTestState = () => {
  const [currentStep, setCurrentStep] = useState<"start" | "test" | "thankyou">("start");
  const [candidate, setCandidate] = useState<Candidate>({ name: "", age: 0, role: "Executive" });
  const [answers, setAnswers] = useState<Record<number, number | string>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(30 * 60);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [sendFullAnswers, setSendFullAnswers] = useState<boolean>(true); // Default to true
  const { toast } = useToast();

  useEffect(() => {
    if (candidate.role) {
      // Get all 15 IQ questions
      const iqQuestionsToInclude = iqQuestions.slice(0, 15);
      
      // Get all 3 EQ questions
      const eqQuestionsToInclude = eqQuestions;
      
      // Get 12 role-specific cultural questions
      const roleSpecificCulturalQuestions = culturalQuestions.filter(
        q => q.forRoles?.includes(candidate.role)
      ).slice(0, 12);
      
      // Combine for a total of 30 questions
      const combined = [
        ...iqQuestionsToInclude,
        ...eqQuestionsToInclude,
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

  const calculateScores = () => {
    let totalScore = 0;
    let iqScore = 0;
    let eqScore = 0;
    let culturalScore = 0;
    
    // Calculate IQ score
    iqQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (typeof userAnswer === 'number' && 
          question.responseType === 'multiple-choice' && 
          question.correctAnswer !== undefined &&
          question.correctAnswer === userAnswer) {
        totalScore++;
        iqScore++;
      }
    });
    
    // Calculate EQ score
    eqQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (typeof userAnswer === 'number' && 
          question.responseType === 'multiple-choice' && 
          question.correctAnswer !== undefined &&
          question.correctAnswer === userAnswer) {
        totalScore++;
        eqScore++;
      }
    });
    
    // Calculate Cultural score
    culturalQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (typeof userAnswer === 'number' && 
          question.responseType === 'multiple-choice' && 
          question.correctAnswer !== undefined &&
          question.correctAnswer === userAnswer) {
        totalScore++;
        culturalScore++;
      }
    });
    
    return {
      totalScore,
      iqScore,
      eqScore,
      culturalScore
    };
  };

  const handleSendFullAnswersChange = (value: boolean) => {
    setSendFullAnswers(value);
  };

  const handleSubmitTest = async () => {
    setTimerActive(false);
    const { totalScore, iqScore, eqScore, culturalScore } = calculateScores();
    
    const submission: TestSubmission = {
      candidate,
      answers,
      score: totalScore,
      submittedAt: new Date().toISOString(),
    };

    console.log("Submission data:", submission);

    try {
      const { error: supabaseError } = await supabase
        .from('iq_test_submissions')
        .insert({
          candidate_name: candidate.name,
          candidate_age: candidate.age,
          candidate_role: candidate.role,
          answers: answers,
          score: totalScore,
          total_questions: allQuestions.length,
          iq_score: iqScore,
          iq_questions: iqQuestions.length,
          eq_score: eqScore, 
          eq_questions: eqQuestions.length,
          cultural_score: culturalScore,
          cultural_questions: culturalQuestions.filter(q => q.forRoles?.includes(candidate.role)).length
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

      const response = await sendTestResultsEmail(submission, true); // Always send full answers
      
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
    
    setCurrentStep("thankyou");
  };

  const handleRestart = () => {
    setCurrentStep("start");
    setAnswers({});
    setCandidate({ name: "", age: 0, role: "Executive" });
    setTimeRemaining(30 * 60);
    setTimerActive(false);
  };

  return {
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
  };
};
