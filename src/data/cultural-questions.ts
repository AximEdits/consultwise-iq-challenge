
import { Question, Role } from "@/types/iq-test";

export const culturalQuestions: Question[] = [
  // Executive Cultural Questions
  {
    id: 201,
    text: "How would you align organizational culture with business strategy as an executive?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Executive']
  },
  {
    id: 202,
    text: "As an executive, how would you approach making decisions that might be unpopular but necessary for the company's long-term success?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Executive']
  },
  {
    id: 203,
    text: "Describe your approach to fostering innovation at the executive level.",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Executive']
  },
  {
    id: 204,
    text: "How do you balance shareholders' expectations with employee well-being?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Executive']
  },
  {
    id: 205,
    text: "Describe your approach to diversity and inclusion at the executive leadership level.",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Executive']
  },
  
  // Lead Cultural Questions
  {
    id: 206,
    text: "As a Lead, how do you ensure your team maintains high quality standards while meeting deadlines?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Lead']
  },
  {
    id: 207,
    text: "How do you approach mentoring team members with different skill levels?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Lead']
  },
  {
    id: 208,
    text: "Describe a time when you had to implement a significant process change. How did you ensure buy-in?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Lead']
  },
  {
    id: 209,
    text: "How do you foster collaboration and knowledge sharing within your team?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Lead']
  },
  {
    id: 210,
    text: "How do you advocate for your team's needs to upper management?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Lead']
  },
  
  // Manager Cultural Questions
  {
    id: 211,
    text: "As a Manager, how do you approach building and sustaining a high-performing team?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Manager']
  },
  {
    id: 212,
    text: "Describe your approach to performance management and giving feedback.",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Manager']
  },
  {
    id: 213,
    text: "How do you balance operational demands with strategic initiatives?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Manager']
  },
  {
    id: 214,
    text: "How do you approach resource allocation and prioritization in your department?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Manager']
  },
  {
    id: 215,
    text: "Describe how you would handle a situation where team morale is low during a challenging project.",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Manager']
  }
];
