
import { Question } from "@/types/iq-test";

export const leadCulturalQuestions: Question[] = [
  // Leadership Role Cultural Questions
  {
    id: 208,
    text: "Can you tell me about a time when you had multiple tasks with tight deadlines? How did you prioritize and ensure everything was completed accurately?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I attempted to manage all tasks simultaneously without establishing a clear plan or prioritization, relying solely on the hope that I would be able to complete them within the required timeframe, despite the risk of decreased efficiency and potential errors",
      "I carefully evaluated the urgency and importance of each task, developed a structured priority list, and implemented effective time management strategies such as the Eisenhower Matrix. Additionally, I delegated tasks when appropriate and ensured accuracy by thoroughly reviewing my work before submission",
      "I prioritized only the simplest and least time-consuming tasks first, deliberately postponing more challenging and complex responsibilities to a later time, even though this approach risked compromising the quality and timeliness of critical work",
      "I focused my efforts on completing the most urgent task within the given deadline but, due to time constraints, was unable to conduct a thorough review to ensure the accuracy and quality of my work before submission"
    ],
    correctAnswer: 1, // B is the correct answer (index 1)
    forRoles: ['Lead']
  },
  {
    id: 209,
    text: "Describe a situation where you made a mistake at work. What did you do to address it?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I shifted the responsibility for the mistake onto a teammate in an effort to avoid facing any potential consequences myself, despite recognizing that this approach could undermine trust and collaboration within the team",
      "I chose to disregard the mistake, deeming it insignificant as it did not have a noticeable impact on any critical processes or outcomes, even though addressing it could have reinforced a culture of accountability and attention to detail",
      "I once sent an incorrect report to a client and, upon recognizing the error, immediately took responsibility by acknowledging my mistake, quickly rectifying the report, and informing the client with a sincere apology. Additionally, I established a double-checking system to ensure greater accuracy and prevent similar errors in the future",
      "After realizing that I had made an error during data entry, I decided not to disclose it, hoping that the oversight would go unnoticed and not cause any major disruptions, despite the risk of potential long-term repercussions"
    ],
    correctAnswer: 2, // C is the correct answer (index 2)
    forRoles: ['Lead']
  },
  {
    id: 210,
    text: "Can you give an example of how you've developed a team member or helped them grow in their role?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I actively mentored a junior colleague by consistently providing constructive feedback, sharing valuable learning resources, and offering hands-on guidance through challenging projects. My continuous support and encouragement contributed significantly to their growth, resulting in improved confidence, enhanced efficiency, and ultimately, their well-deserved promotion to a senior position",
      "I assisted a teammate by taking on the majority of their workload to prevent them from facing difficulties, although this approach may have limited their opportunity to develop essential skills and gain independent experience",
      "I allowed my team members to navigate their own development journeys, choosing to intervene and provide assistance only when explicitly requested, which, while fostering independence, may have also delayed opportunities for proactive mentorship and support",
      "I encouraged a team member to assume additional responsibilities and take on more complex tasks; however, I provided minimal guidance and expected them to independently find solutions, which could have posed challenges to their learning process and overall development"
    ],
    correctAnswer: 0, // A is the correct answer (index 0)
    forRoles: ['Lead']
  },
  {
    id: 211,
    text: "A new client is struggling to understand your company's processes. What is your approach?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would share the standard process document with the client and encourage them to navigate the procedures independently, trusting that they will figure out the necessary steps on their own, though this approach may risk leaving them feeling unsupported or overwhelmed",
      "I would take the time to provide the client with clear, step-by-step guidance, breaking down complex processes into more manageable parts, and offering additional support whenever needed to ensure they feel confident and well-informed",
      "I would refer the client to another team or department for assistance, limiting my involvement in the process and potentially missing an opportunity to build a strong, supportive relationship with the client from the outset",
      "I would explain to the client that understanding the company's processes will take time and encourage them to adapt gradually, but without offering immediate, hands-on support that could help them overcome initial challenges more smoothly"
    ],
    correctAnswer: 1, // B is the correct answer (index 1)
    forRoles: ['Lead']
  },
  {
    id: 212,
    text: "You receive an opportunity for a challenging project outside your expertise. What is your response?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would decline the opportunity, expressing that it falls outside my comfort zone, as I prefer to focus on tasks within my existing skill set rather than venturing into unfamiliar territory, even if it means missing a chance to expand my capabilities",
      "I would immediately pass the project on to a colleague without making an effort to explore or understand the requirements, prioritizing my own convenience over the potential to learn and contribute to a challenging initiative",
      "I would express dissatisfaction about the additional workload, highlighting the challenge of taking on a project outside my expertise, which might affect team morale and overlook the potential benefits of embracing new opportunities",
      "I would embrace the challenging project as an opportunity to grow, proactively seeking resources and support to acquire new skills, while demonstrating adaptability, resilience, and a willingness to contribute beyond my current expertise"
    ],
    correctAnswer: 3, // D is the correct answer (index 3)
    forRoles: ['Lead']
  },
  {
    id: 213,
    text: "How do you encourage a culture of continuous learning in your team?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I would actively foster a culture of continuous learning by providing consistent mentorship, sharing relevant learning resources, and encouraging team members to develop new skills, ensuring they feel supported and motivated to enhance their professional capabilities",
      "I would adopt a more hands-off approach by allowing employees to independently seek out learning opportunities, trusting them to take ownership of their personal development without structured guidance or support",
      "I would prioritize achieving immediate results over long-term growth, focusing solely on performance metrics and project outcomes rather than investing time and effort in nurturing the continuous learning and development of team members",
      "I would avoid dedicating time and resources to employee training, viewing it as a time-consuming process that could detract from day-to-day operational efficiency, despite the potential long-term benefits of upskilling the team"
    ],
    correctAnswer: 0, // A is the correct answer (index 0)
    forRoles: ['Lead']
  },
  {
    id: 214,
    text: "How do you handle conflicts within your team? Can you give an example?",
    questionType: 'cultural',
    responseType: 'multiple-choice',
    options: [
      "I prefer to avoid direct involvement in team conflicts, choosing to let team members resolve their issues independently, even if this approach risks prolonging disagreements or affecting team morale due to a lack of active mediation",
      "I tend to take sides in conflicts based on the experience level or perceived value of the team members involved, which, while potentially resolving the issue quickly, may also lead to feelings of bias or resentment within the team",
      "I address conflicts by fostering open communication between team members, actively listening to both perspectives, and facilitating a dialogue to find a mutually beneficial solution. For example, I once mediated a disagreement over project responsibilities by clarifying individual roles and expectations, which ultimately improved collaboration and strengthened team dynamics",
      "I manage conflicts by unilaterally imposing my decision without consulting the team, prioritizing efficiency over open discussion, which may resolve the issue swiftly but could also limit team members' sense of inclusion and ownership in the resolution process"
    ],
    correctAnswer: 2, // C is the correct answer (index 2)
    forRoles: ['Lead']
  }
];
