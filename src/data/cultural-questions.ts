
import { Question, Role } from "@/types/iq-test";

export const culturalQuestions: Question[] = [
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
  },
  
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
  },
  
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
  },
  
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
