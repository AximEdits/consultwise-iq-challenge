
import { TestSubmission } from "@/types/iq-test";

export const sendTestResultsEmail = async (
  submission: TestSubmission,
  fullAnswers: boolean = false
): Promise<Response> => {
  const formattedAnswers = fullAnswers 
    ? Object.entries(submission.answers).map(([id, answer]) => {
        return `Question ${id}: ${typeof answer === 'number' ? `Option ${answer + 1}` : answer}`;
      }).join('\n\n')
    : JSON.stringify(submission.answers);
  
  const percentage = Math.round((submission.score / Object.keys(submission.answers).length) * 100);
  
  return await fetch("https://formspree.io/f/mvgknjap", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      subject: `Assessment Results for ${submission.candidate.name} (${submission.candidate.role})`,
      name: submission.candidate.name,
      age: submission.candidate.age,
      role: submission.candidate.role,
      score: `${submission.score}/${Object.keys(submission.answers).length} (${percentage}%)`,
      answers: fullAnswers ? formattedAnswers : JSON.stringify(submission.answers),
      fullAnswers: fullAnswers,
      submittedAt: submission.submittedAt
    }),
  });
};
