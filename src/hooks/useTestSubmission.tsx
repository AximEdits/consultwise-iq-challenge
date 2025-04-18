
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { sendTestResultsEmail } from "@/utils/email-utils";
import { Candidate, TestSubmission } from "@/types/iq-test";

export const useTestSubmission = () => {
  const { toast } = useToast();

  const submitTest = async (
    candidate: Candidate,
    answers: Record<number, number | string>,
    allQuestions: any[]
  ) => {
    try {
      console.log("Submitting test results to Supabase...");
      const totalScore = calculateTotalScore(answers, allQuestions);
      
      const { error: supabaseError } = await supabase
        .from('iq_test_submissions')
        .insert({
          candidate_name: candidate.name,
          candidate_age: candidate.age,
          candidate_role: candidate.role,
          answers: answers,
          score: totalScore.totalScore,
          total_questions: allQuestions.length,
          iq_score: totalScore.iqScore,
          iq_questions: totalScore.iqQuestions,
          eq_score: totalScore.eqScore,
          eq_questions: totalScore.eqQuestions,
          cultural_score: totalScore.culturalScore,
          cultural_questions: totalScore.culturalQuestions,
          submitted_at: new Date().toISOString()
        });

      if (supabaseError) {
        console.error("Error submitting to Supabase:", supabaseError);
        throw new Error("Failed to save assessment");
      }

      console.log("Test results saved to Supabase successfully");
      
      const submission: TestSubmission = {
        candidate,
        answers,
        score: totalScore.totalScore,
        submittedAt: new Date().toISOString(),
      };

      const response = await sendTestResultsEmail(submission, true);
      if (!response.ok) {
        console.error("Error sending email notification");
      }
      
      toast({
        title: "Assessment submitted",
        description: "Thank you for completing the assessment.",
      });
      
      return true;
    } catch (error) {
      console.error("Error in submission process:", error);
      toast({
        title: "Submission error",
        description: "There was an error submitting your assessment. Please try again.",
        variant: "destructive",
      });
      return false;
    }
  };

  return { submitTest };
};

const calculateTotalScore = (answers: Record<number, number | string>, questions: any[]) => {
  let totalScore = 0;
  let iqScore = 0;
  let eqScore = 0;
  let culturalScore = 0;
  let iqQuestions = 0;
  let eqQuestions = 0;
  let culturalQuestions = 0;

  questions.forEach(question => {
    const userAnswer = answers[question.id];
    if (typeof userAnswer === 'number' && 
        question.responseType === 'multiple-choice' && 
        question.correctAnswer !== undefined &&
        question.correctAnswer === userAnswer) {
      totalScore++;
      
      switch(question.questionType) {
        case 'iq':
          iqScore++;
          break;
        case 'eq':
          eqScore++;
          break;
        case 'cultural':
          culturalScore++;
          break;
      }
    }
    
    switch(question.questionType) {
      case 'iq':
        iqQuestions++;
        break;
      case 'eq':
        eqQuestions++;
        break;
      case 'cultural':
        culturalQuestions++;
        break;
    }
  });

  return {
    totalScore,
    iqScore,
    eqScore,
    culturalScore,
    iqQuestions,
    eqQuestions,
    culturalQuestions
  };
};
