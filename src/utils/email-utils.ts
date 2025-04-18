import { TestSubmission, Question } from "@/types/iq-test";
import { iqQuestions } from "@/data/iq-questions";
import { eqQuestions } from "@/data/eq-questions";
import { culturalQuestions } from "@/data/cultural-questions";

export const sendTestResultsEmail = async (
  submission: TestSubmission,
  fullAnswers: boolean = true
): Promise<Response> => {
  const iqScore = calculateSectionScore(submission.answers, iqQuestions);
  const eqScore = calculateSectionScore(submission.answers, eqQuestions);
  const culturalScore = calculateSectionScore(submission.answers, culturalQuestions);
  
  const formattedAnswers = formatAnswers(submission.answers, fullAnswers);
  
  const iqPercentage = Math.round((iqScore.score / iqScore.total) * 100) || 0;
  const eqPercentage = Math.round((eqScore.score / eqScore.total) * 100) || 0;
  const culturalPercentage = Math.round((culturalScore.score / culturalScore.total) * 100) || 0;
  const totalPercentage = Math.round((submission.score / Object.keys(submission.answers).length) * 100) || 0;

  console.log("Preparing to send email results...");
  
  const resultsSummary = `
Test Results for ${submission.candidate.name}
Role: ${submission.candidate.role}
Age: ${submission.candidate.age}
Submitted at: ${submission.submittedAt}

Overall Score: ${submission.score}/${Object.keys(submission.answers).length} (${totalPercentage}%)
IQ Assessment: ${iqScore.score}/${iqScore.total} (${iqPercentage}%)
EQ Assessment: ${eqScore.score}/${eqScore.total} (${eqPercentage}%)
Cultural Assessment: ${culturalScore.score}/${culturalScore.total} (${culturalPercentage}%)

${fullAnswers ? `Detailed Answers:\n${formattedAnswers}` : 'Detailed answers not included.'}
`;

  console.log("Sending results to Formspree...");
  console.log("Form endpoint: https://formspree.io/f/mvgknjap");
  
  // Create a simple payload that's easy for Formspree to handle
  const payload = {
    _subject: `Assessment Results for ${submission.candidate.name} (${submission.candidate.role})`,
    name: submission.candidate.name,
    email: "results@assessment-app.com", // Add a sender email to help with delivery
    message: resultsSummary,
    role: submission.candidate.role,
    score: `${submission.score}/${Object.keys(submission.answers).length} (${totalPercentage}%)`,
    submittedAt: submission.submittedAt
  };
  
  console.log("Email payload:", JSON.stringify(payload, null, 2));
  
  try {
    const response = await fetch("https://formspree.io/f/mvgknjap", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload),
    });
    
    console.log("Response status:", response.status);
    
    if (response.ok) {
      console.log("Email sent successfully!");
    } else {
      console.error("Failed to send email:", await response.text());
    }
    
    return response;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

const calculateSectionScore = (answers: Record<number, number | string>, questions: Question[]) => {
  let score = 0;
  let answeredQuestions = 0;
  
  questions.forEach(question => {
    const userAnswer = answers[question.id];
    
    if (userAnswer !== undefined) {
      answeredQuestions++;
      
      if (typeof userAnswer === 'number' && 
          question.responseType === 'multiple-choice' && 
          question.correctAnswer !== undefined &&
          question.correctAnswer === userAnswer) {
        score++;
      }
    }
  });
  
  return { score, total: answeredQuestions };
};

const formatAnswers = (answers: Record<number, number | string>, fullAnswers: boolean) => {
  const allQuestions = [...iqQuestions, ...eqQuestions, ...culturalQuestions];
  
  return Object.entries(answers).map(([id, answer]) => {
    const questionId = parseInt(id);
    const question = allQuestions.find(q => q.id === questionId);
    
    if (!question) {
      return `Question ${id}: ${typeof answer === 'number' ? `Option ${answer + 1}` : answer}`;
    }
    
    if (question.responseType === 'multiple-choice' && typeof answer === 'number' && question.options) {
      const isCorrect = question.correctAnswer !== undefined && question.correctAnswer === answer;
      const correctIndicator = isCorrect ? '✓ ' : '✗ ';
      
      return `${question.questionType.toUpperCase()} Question ${id}: "${question.text}"\n` + 
             `Selected: ${correctIndicator}${question.options[answer]}\n` + 
             (question.correctAnswer !== undefined && !isCorrect ? 
               `Correct Answer: ${question.options[question.correctAnswer]}\n` : '');
    } else if (question.responseType === 'text') {
      return `${question.questionType.toUpperCase()} Question ${id}: "${question.text}"\n` + 
             `Answer: ${answer}`;
    }
    
    return `Question ${id}: ${typeof answer === 'number' ? `Option ${answer + 1}` : answer}`;
  }).join('\n\n');
};
