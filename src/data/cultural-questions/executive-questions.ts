
import { Question } from "@/types/iq-test";

export const executiveCulturalQuestions: Question[] = [
  // Executive Cultural Questions
  {
    id: 201,
    text: "A co-worker frequently misses deadlines, affecting your team's performance. What is the best approach?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would proactively escalate the issue to management, ensuring that all relevant details, including the impact on the team's performance and project timelines, are clearly communicated to facilitate an appropriate and timely resolution while maintaining transparency and professionalism",
      "I would initiate a direct and respectful conversation with the co-worker, offering assistance and support to understand the challenges they are facing and collaboratively working towards solutions that help them meet deadlines more consistently",
      "I would choose to overlook the problem, opting not to take any action or involve myself despite being aware of the situation, which could risk continued performance issues and negatively affect the team's overall productivity and morale",
      "I would independently take on the full responsibility of completing the work without seeking assistance or addressing the underlying issue with the concerned co-worker, which might resolve immediate deadlines but could lead to long-term burnout and unaddressed performance gaps within the team"
    ],
    correctAnswer: 1, // B is the correct answer (index 1)
    forRoles: ['Executive']
  },
  {
    id: 202,
    text: "Your company faces a sudden IT security breach. What should be your immediate action?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "Promptly notify the IT security team, providing a detailed account of the issue to ensure that the necessary measures are taken to mitigate potential risks and secure the system",
      "Take the initiative to troubleshoot and resolve the issue independently, relying on your technical knowledge and problem-solving skills before seeking external assistance",
      "Prioritize informing customers about the issue, ensuring they are aware of any potential impact while maintaining transparency and managing their expectations",
      "Opt to restart all systems as an immediate measure, aiming to resolve the issue through a complete system reboot, despite the potential risk of data loss or service disruption"
    ],
    correctAnswer: 0, // A is the correct answer (index 0)
    forRoles: ['Executive']
  },
  {
    id: 203,
    text: "Tell me about a time you faced an ethical issue at work. How did you resolve it?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I observed that a coworker was consistently taking extended breaks, which I perceived as unfair to the rest of the team. Rather than addressing the issue through appropriate channels, I chose to mirror their behavior by also taking longer breaks, potentially compromising workplace productivity and standards",
      "Upon witnessing a supplier attempting to offer bribes to expedite a business deal, I consciously decided to disregard the situation, rationalizing that it was not within my scope of responsibility, despite the ethical implications involved",
      "When I became aware that a colleague was deliberately inflating expense reports, I took the initiative to gather substantial evidence and reported the misconduct to my manager, ensuring that company policies were enforced while handling the situation with integrity and professionalism",
      "I overheard confidential company information being disclosed to external parties, but I chose to remain silent to avoid potential conflict, despite recognizing the possible risks to the organization's security and reputation"
    ],
    correctAnswer: 2, // C is the correct answer (index 2)
    forRoles: ['Executive']
  },
  {
    id: 204,
    text: "How would you handle a situation where a customer is dissatisfied with a service or product?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would inform the customer that, while I understand their frustration, there is unfortunately nothing I can do to resolve the issue as it is beyond my control and not a result of my actions, thereby distancing myself from the problem without seeking further resolution",
      "I would actively listen to the customer's concerns, acknowledge their frustration with empathy, and provide a thoughtful solution that aligns with company policies, such as offering a refund, replacement, or discount, to ensure customer satisfaction while upholding organizational standards",
      "I would choose to limit my interaction with the customer to avoid escalating the situation further, thereby minimizing the risk of additional complaints, even if it means not fully addressing their concerns",
      "I would immediately offer a full refund as a quick resolution, without thoroughly assessing the situation or verifying the appropriate course of action according to company policy, potentially setting a precedent that may not align with organizational guidelines"
    ],
    correctAnswer: 1, // B is the correct answer (index 1)
    forRoles: ['Executive']
  },
  {
    id: 205,
    text: "If the error was minor and not likely to impact the client significantly, what would still be a professional approach?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would choose to overlook the mistake entirely in order to avoid drawing unnecessary attention to it, even if it means risking potential future complications or compromising the accuracy of the work",
      "I would attempt to pass off the error as an intentional choice, thereby avoiding the need to explain the mistake, despite the possibility of undermining trust if the truth were to be discovered",
      "I would acknowledge the error openly with the client, providing a clear explanation and corrective action to maintain transparency, foster trust, and uphold professional integrity",
      "I would discreetly correct the mistake within the report without informing anyone, prioritizing a seamless resolution over transparency, even if it meant withholding important information from relevant stakeholders"
    ],
    correctAnswer: 2, // C is the correct answer (index 2)
    forRoles: ['Executive']
  },
  {
    id: 206,
    text: "If you feel your performance is dropping due to the nature of the task, what should you do?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would choose to halt any further progress on the task until it is formally reassigned, regardless of its urgency or importance, placing the responsibility on management to find an alternative solution",
      "I would intermittently work on the task at a slower pace, balancing it with other responsibilities to avoid burnout, even if it means delaying the completion of the task beyond expected timelines",
      "I would deprioritize the task entirely, focusing my efforts on more engaging and stimulating work, even if it means neglecting a potentially critical responsibility",
      "I would proactively engage with my manager to discuss potential efficiencies or process improvements, aiming to enhance productivity and streamline the task while ensuring its timely and effective completion"
    ],
    correctAnswer: 3, // D is the correct answer (index 3)
    forRoles: ['Executive']
  },
  {
    id: 207,
    text: "If your manager suggests additional training to prevent future errors, how would you respond?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would willingly accept the training, viewing it as an opportunity to enhance my skills and knowledge, regardless of the circumstances that led to the suggestion, recognizing that continuous learning contributes to both personal and professional growth",
      "I would decline the training, believing that since the issue was not entirely my fault, the additional training is unnecessary and unjustified, potentially missing an opportunity for improvement",
      "I would propose that another team member might benefit more from the training than I would, subtly shifting the focus away from myself and suggesting that my performance does not warrant further development in that area",
      "I would disregard the recommendation for training and continue with my work as usual, choosing not to address the feedback or seek opportunities for growth, despite the potential benefits that training could provide"
    ],
    correctAnswer: 0, // A is the correct answer (index 0)
    forRoles: ['Executive']
  }
];
