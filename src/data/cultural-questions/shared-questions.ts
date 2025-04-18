
import { Question } from "@/types/iq-test";

export const sharedCulturalQuestions: Question[] = [
  // Shared questions for all roles - Social Media Participation
  {
    id: 222,
    text: "In today's digital age, employee participation in company social media content plays a significant role in enhancing brand presence and fostering trust with clients. How would you approach participating in such initiatives?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I am open to participating when required, understanding that it supports the company's brand, but may prefer occasional involvement",
      "I actively embrace opportunities to represent the company's values and services through social media content and believe it contributes to both personal and professional growth",
      "While I recognize the importance of social media presence, I would prefer to contribute to the company's success through other means that do not involve public-facing content",
      "I believe my strengths lie outside of social media participation, and I would be more comfortable focusing on non-public aspects of my role"
    ],
    correctAnswer: 1, // B is the correct answer (index 1)
    forRoles: ['Executive', 'Lead', 'Manager']
  },
  {
    id: 223,
    text: "In a scenario where the company plans to create a series of social media videos highlighting employee experiences, how would you respond if asked to participate, considering the potential impact on both your professional image and the company's brand?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would prefer to contribute behind the scenes, as I believe my strengths lie in non-public-facing roles",
      "I might have reservations but would consider participating if my involvement adds value to the project and supports the company's goals",
      "I would be open to participating, provided I have clear communication and preparation to ensure alignment with the company's vision",
      "I would eagerly participate, recognizing the opportunity to enhance both my personal brand and the company's reputation through authentic engagement"
    ],
    correctAnswer: 3, // D is the correct answer (index 3)
    forRoles: ['Executive', 'Lead', 'Manager']
  },
  
  // Text-based questions for all roles
  {
    id: 224,
    text: "Can you tell me about a new skill or knowledge area you've recently learned and how it has impacted your work?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Executive', 'Lead', 'Manager']
  },
  {
    id: 225,
    text: "What are your long-term career goals, and what steps are you currently taking to achieve them?",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Executive', 'Lead', 'Manager']
  },
  {
    id: 226,
    text: "Describe your personality.",
    questionType: 'cultural',
    responseType: 'text',
    forRoles: ['Executive', 'Lead', 'Manager']
  }
];
