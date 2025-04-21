
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { sendTestResultsEmail } from "@/utils/email-utils";
import { Candidate, TestSubmission } from "@/types/iq-test";

export const useTestSubmission = () => {
  const { toast } = useToast();

  const submitTest = async (
    candidate: Candidate,
    answers: Record<number, number | string>,
    allQuestions: any[],
    sendFullAnswers: boolean = true
  ) => {
    try {
      console.log("Starting test submission process...");
      console.log("Will send full answers:", sendFullAnswers);
      const totalScore = calculateTotalScore(answers, allQuestions);
      
      // Save to Supabase
      console.log("Saving to Supabase...");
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
          submitted_at: new Date().toISOString()
        });

      if (supabaseError) {
        console.error("Supabase submission error:", supabaseError);
        throw new Error("Failed to save test results");
      }
      
      console.log("Successfully saved to Supabase");

      // Send email with results
      console.log("Sending email notification...");
      const submission: TestSubmission = {
        candidate,
        answers,
        score: totalScore.totalScore,
        submittedAt: new Date().toISOString(),
      };

      // Debug the submission data
      console.log("Email submission data:", JSON.stringify(submission));

      try {
        const emailResponse = await sendTestResultsEmail(submission, sendFullAnswers);
        console.log("Email API response:", emailResponse);
        
        // Detailed response logging
        if (!emailResponse.ok) {
          const errorText = await emailResponse.text();
          console.error("Email sending failed:", errorText);
          console.error("Email status code:", emailResponse.status);
          console.error("Email status text:", emailResponse.statusText);
          
          toast({
            title: "Email Notification Issue",
            description: `Your results were saved but there was an issue sending the email notification. Status: ${emailResponse.status}`,
            variant: "destructive",
          });
        } else {
          let responseData;
          try {
            responseData = await emailResponse.json();
            console.log("Email sent successfully:", responseData);
          } catch (e) {
            const responseText = await emailResponse.text();
            console.log("Email response is not JSON:", responseText);
          }
          
          toast({
            title: "Test Submitted Successfully",
            description: "Your assessment has been completed and results have been sent via email.",
          });
        }
      } catch (emailError) {
        console.error("Exception in email sending:", emailError);
        toast({
          title: "Email Notification Error",
          description: `Your results were saved but we couldn't send the email notification: ${emailError.message}`,
          variant: "destructive",
        });
      }
      
      // We already show a toast above, so remove this duplicate toast
      // to avoid confusion when there's an email sending error
      return true;
    } catch (error) {
      console.error("Error in submission process:", error);
      toast({
        title: "Submission Error",
        description: "There was an error submitting your test. Please try again.",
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
