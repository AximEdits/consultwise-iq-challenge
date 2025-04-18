
import { Question } from "@/types/iq-test";

export const eqQuestions: Question[] = [
  {
    id: 101,
    text: "When receiving criticism from a colleague or manager, what is your most typical emotional response?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I immediately feel defensive and struggle to control my emotional reaction, often responding with justifications or counter-criticisms",
      "I maintain a neutral expression but internally feel hurt and upset, though I try not to show it in the moment",
      "I genuinely appreciate the feedback and feel curious about how I can improve, viewing criticism as an opportunity for growth",
      "I tend to overthink the criticism afterward, sometimes experiencing anxiety about how others perceive me"
    ],
    correctAnswer: 2
  },
  {
    id: 102,
    text: "When a team member is visibly upset during a meeting, what would be your first response?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "Continue with the meeting agenda to avoid drawing attention to their emotional state",
      "Immediately ask them what's wrong in front of everyone to address the issue",
      "Privately check in with them after the meeting to see if they need support",
      "Suggest that everyone take a short break, providing an opportunity to speak with them discreetly"
    ],
    correctAnswer: 2
  },
  {
    id: 103,
    text: "How do you typically handle stress during high-pressure situations at work?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I become withdrawn and focus intensely on my tasks, often ignoring colleagues and communication",
      "I acknowledge the pressure and implement specific coping strategies like deep breathing or brief breaks",
      "I tend to verbalize my stress and may sometimes transfer tension to those around me",
      "I often push through by working longer hours, sacrificing personal time and self-care"
    ],
    correctAnswer: 1
  }
];
