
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
    ]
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
    ]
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
    ]
  },
  {
    id: 104,
    text: "When faced with an unexpected project setback, how do you typically manage your emotional response?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I take a moment to process my initial disappointment, then focus objectively on identifying solutions",
      "I immediately jump into problem-solving mode, pushing any emotions aside until later",
      "I express my frustration openly to help the team understand the severity of the situation",
      "I tend to internalize the setback as a personal failure, which can affect my confidence"
    ]
  },
  {
    id: 105,
    text: "How do you respond when a colleague takes credit for your work or idea?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I immediately confront them in front of others to set the record straight",
      "I privately address the issue with them, expressing how their actions made me feel",
      "I remain silent but harbor resentment, which affects our working relationship",
      "I find a way to subtly make my contribution known without directly challenging them"
    ]
  },
  {
    id: 106,
    text: "When working with someone whose communication style is very different from yours, what approach do you take?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I expect them to adapt to my communication preferences since they are more effective",
      "I make an effort to understand their style and adjust my approach accordingly",
      "I maintain my natural style but try to be more patient when misunderstandings occur",
      "I prefer to minimize direct communication and rely on email or messaging instead"
    ]
  },
  {
    id: 107,
    text: "How do you handle situations where you need to deliver difficult feedback to a colleague?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I am direct and straightforward, focusing on efficiency rather than emotional impact",
      "I avoid giving negative feedback whenever possible to maintain harmony",
      "I use the 'sandwich approach,' starting and ending with positive comments",
      "I prepare thoughtfully, deliver feedback privately, and focus on specific behaviors rather than personal characteristics"
    ]
  },
  {
    id: 108,
    text: "When you notice a team member struggling with their workload, what is your typical response?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I wait for them to ask for help, respecting their autonomy to manage their own work",
      "I immediately offer to take some tasks off their plate without discussing it first",
      "I approach them privately to acknowledge what I've observed and offer support",
      "I mention my observation to a manager so they can address the situation"
    ]
  },
  {
    id: 109,
    text: "How do you respond when your ideas or suggestions are rejected in a meeting?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I feel personally rejected and may withdraw from further participation",
      "I listen to the feedback, ask clarifying questions, and consider how to refine my ideas",
      "I persist and repeatedly try to convince others of the merit of my original suggestion",
      "I outwardly accept the decision but may feel resentful if I still believe my idea was better"
    ]
  },
  {
    id: 110,
    text: "When multiple competing priorities demand your attention simultaneously, how do you manage your emotions and focus?",
    questionType: 'eq',
    responseType: 'multiple-choice',
    options: [
      "I often feel overwhelmed and may procrastinate before taking action",
      "I immediately delegate what I can to others, sometimes without proper instruction",
      "I take time to evaluate each priority objectively, make a clear plan, and communicate my approach to stakeholders",
      "I focus intensely on one task at a time, often ignoring other responsibilities until the first one is complete"
    ]
  }
];
