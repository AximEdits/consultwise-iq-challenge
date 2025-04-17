
import { Question } from "@/types/iq-test";

export const managerCulturalQuestions: Question[] = [
  // Manager Role Cultural Questions
  {
    id: 215,
    text: "Your company implements a new client service model, but your team resists the change. What do you do?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would enforce the new client service model without engaging in any discussion with the team, prioritizing compliance over understanding, even though this approach may result in lingering resistance or decreased morale due to a lack of transparency and collaboration",
      "I would allow the team to continue using the old processes despite the new model being in place, avoiding immediate confrontation but potentially hindering the organization's efforts to improve client service and streamline operations",
      "I would actively communicate the benefits of the new client service model to the team, addressing their concerns through open dialogue, and demonstrating my own commitment to the change by leading through example, ensuring a smoother transition and fostering a culture of adaptability",
      "I would avoid getting involved in the implementation process altogether, choosing not to address the team's resistance or support the adoption of the new model, which could delay its successful integration and affect overall team performance"
    ],
    correctAnswer: 2, // C is the correct answer (index 2)
    forRoles: ['Manager']
  },
  {
    id: 216,
    text: "What do you do when you realize you need to improve in a specific area?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would delegate tasks related to that specific area to someone else, relying on their expertise to manage the responsibilities while avoiding personal development opportunities that could enhance my skills and benefit the team in the long run",
      "I would proactively seek relevant training or learning resources to strengthen my knowledge in that area, apply the newly acquired skills to my work, and share key insights with my team to foster collective growth and continuous improvement",
      "I would choose to ignore the gap in my knowledge or skills, continuing with my tasks as usual despite the potential negative impact on the quality of my work and the missed opportunity for self-improvement",
      "I would pretend to have the necessary knowledge, attempting to cover up my lack of expertise, which might lead to mistakes, inefficiencies, or a loss of trust from colleagues and stakeholders over time"
    ],
    correctAnswer: 1, // B is the correct answer (index 1)
    forRoles: ['Manager']
  },
  {
    id: 217,
    text: "How would you handle a critical situation where a key client expresses dissatisfaction with your team's service?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would offer a prompt apology to the client without taking any further steps to investigate or resolve the issue, potentially leaving the underlying problem unaddressed and risking continued dissatisfaction or damage to the client relationship",
      "I would sincerely apologize to the client, conduct a thorough investigation to identify the root cause of their dissatisfaction, implement corrective actions to address the issue, and communicate a well-considered solution that aligns with the client's expectations while establishing measures to prevent similar occurrences in the future",
      "I would attempt to shift the blame for the client's dissatisfaction to another department or team member, focusing on deflecting responsibility rather than taking ownership and working towards a constructive resolution",
      "I would inform the client that their expectations are unrealistic and suggest that they adjust them, potentially jeopardizing the client relationship by failing to acknowledge their concerns or seek mutually beneficial solutions"
    ],
    correctAnswer: 1, // B is the correct answer (index 1)
    forRoles: ['Manager']
  },
  {
    id: 218,
    text: "As a manager in a critical role, how do you handle multiple high-stake tasks with tight deadlines while ensuring team efficiency and project accuracy?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would systematically evaluate the criticality and potential impact of each task, establish a structured priority framework to ensure that the most urgent and significant tasks are addressed first, delegate responsibilities to the most suitable team members based on their strengths, continuously monitor progress, and conduct thorough reviews to maintain quality standards despite time constraints.",
      "I would prioritize less critical tasks initially, postponing high-impact tasks until later, which could result in project delays, increased pressure as deadlines approach, and potential negative consequences for overall project success.",
      "I would focus on completing urgent tasks as quickly as possible without conducting proper quality checks, potentially compromising the accuracy and reliability of the final deliverables due to insufficient time spent on thorough reviews",
      "I would attempt to handle all high-stake tasks independently without establishing a clear structure or involving my team, increasing the risk of delays, errors, and inefficiencies due to an overwhelming workload and lack of collaboration"
    ],
    correctAnswer: 0, // A is the correct answer (index 0)
    forRoles: ['Manager']
  },
  {
    id: 219,
    text: "As a manager, describe a time when you made a critical mistake at work. How did you address and resolve it to maintain team trust and project success?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I chose to ignore the mistake, hoping it would go unnoticed, which risked potential negative consequences for the project and could have undermined trust within the team due to a lack of accountability",
      "I shifted the responsibility for the mistake to a team member to avoid facing accountability myself, which could have damaged team morale, trust, and collaboration by creating an environment of blame rather than shared responsibility",
      "I corrected the mistake independently without informing anyone, which, while resolving the immediate issue, risked further complications due to the lack of transparency and missed opportunity for the team to learn from the error",
      "I openly acknowledged the mistake to all relevant stakeholders, thoroughly analyzed its impact on the project, implemented corrective actions to mitigate any negative effects, communicated transparently with the team about the steps taken, and introduced preventive measures to ensure similar mistakes would be avoided in the future, thereby maintaining trust and ensuring project success."
    ],
    correctAnswer: 3, // D is the correct answer (index 3)
    forRoles: ['Manager']
  },
  {
    id: 220,
    text: "As a manager, how do you handle conflicts within your team, especially when it impacts project outcomes? Can you provide an example?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would avoid directly addressing the conflict, hoping that it resolves on its own over time, which could risk escalating tensions, affecting team morale, and jeopardizing project outcomes due to unresolved issues",
      "I would take sides based on personal preferences or biases without thoroughly considering the overall team dynamics, potentially creating further division within the team and undermining fairness, collaboration, and trust",
      "I would address the conflict directly by facilitating open and respectful communication between team members, actively listening to all perspectives, mediating a fair and balanced resolution, and ensuring that the team remains focused on shared objectives and project success despite the initial disagreement",
      "I would implement a solution independently without consulting the involved parties, which might resolve the issue temporarily but could risk further tension and dissatisfaction within the team due to a lack of inclusivity and mutual understanding"
    ],
    correctAnswer: 2, // C is the correct answer (index 2)
    forRoles: ['Manager']
  },
  {
    id: 221,
    text: "As a manager, how do you foster a culture of continuous learning within your team to ensure ongoing development and high performance?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would provide minimal training and expect the team to learn independently without offering structured support or resources, which could hinder their development and limit opportunities for growth within the organization",
      "I would actively promote a culture of continuous learning by encouraging regular knowledge-sharing sessions, providing access to relevant training resources, supporting professional development opportunities such as workshops and certifications, and recognizing and rewarding team members who take the initiative to pursue growth, thereby fostering an environment of ongoing development and high performance",
      "I would focus solely on immediate tasks and short-term project goals, deprioritizing learning and development initiatives, which could limit the team's potential for innovation, skill enhancement, and long-term success",
      "I would discourage team members from spending time on learning and development due to workload concerns, potentially stifling creativity, growth, and overall team engagement in the pursuit of continuous improvement"
    ],
    correctAnswer: 1, // B is the correct answer (index 1)
    forRoles: ['Manager']
  }
];
