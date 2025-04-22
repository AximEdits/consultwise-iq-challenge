
import { Question } from "@/types/iq-test";

export const iqQuestions: Question[] = [
  {
    id: 1,
    text: "Complete the sequence: 3, 7, 15, 31, ...?",
    options: ["63", "51", "47", "45"],
    correctAnswer: 0, // 63 (multiply by 2 and add 1)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 2,
    text: "If you rearrange the letters 'RAPETIDE', you would get:",
    options: ["PARADISE", "DESPAIR", "REPAIRED", "DEPARTED"],
    correctAnswer: 3, // DEPARTED
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 3,
    text: "Which number should replace the question mark? 8:4 as 10:? ",
    options: ["6", "5", "4", "3"],
    correctAnswer: 1, // 5 (half of the first number)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 4,
    text: "What letter comes next: D, H, L, P, ...?",
    options: ["S", "T", "U", "R"],
    correctAnswer: 1, // T (skip 3 letters each time)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 5,
    text: "Complete the analogy: Forest is to tree as ocean is to:",
    options: ["Wave", "Fish", "Water", "Blue"],
    correctAnswer: 1, // Fish (component of the environment)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 6,
    text: "Which figure completes the pattern? 🔲➡️⭕➡️🔺➡️🔲➡️⭕➡️...?",
    options: ["⭕", "🔲", "🔺", "⬡"],
    correctAnswer: 2, // 🔺 (pattern repeats: square, circle, triangle)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 7,
    text: "In a certain code, GIVE becomes EVIG. How would TOME be written?",
    options: ["EMOT", "MOTE", "TEMO", "MOTE"],
    correctAnswer: 0, // EMOT (reverse the letters)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 8,
    text: "What number should come next: 1, 3, 6, 10, 15, ...?",
    options: ["18", "21", "24", "20"],
    correctAnswer: 1, // 21 (add 2, then 3, then 4, then 5...)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 9,
    text: "If all Glips are Floops, and no Floops are Twoops, then:",
    options: [
      "All Glips are Twoops",
      "No Glips are Twoops",
      "Some Glips are Twoops",
      "Cannot be determined"
    ],
    correctAnswer: 1, // No Glips are Twoops (syllogism)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 10,
    text: "Which word does NOT belong with the others?",
    options: ["Jupiter", "Mars", "Venus", "Neptune"],
    correctAnswer: 0, // Jupiter (only gas giant, others are rocky planets)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 11,
    text: "What comes next in the pattern: 2, 6, 12, 20, 30, ...?",
    options: ["36", "40", "42", "44"],
    correctAnswer: 2, // 42 (add 4, then 6, then 8, then 10...)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 12,
    text: "If RED = 27 and BLUE = 48, what does GREEN equal?",
    options: ["75", "65", "55", "45"],
    correctAnswer: 0, // 75 (sum of position of letters in alphabet: G=7, R=18, E=5, E=5, N=14)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 13,
    text: "Which number is the odd one out?",
    options: ["256", "625", "1296", "1024"],
    correctAnswer: 1, // 625 (only number that's not a power of 2)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 14,
    text: "Complete the sequence: Triangle(3), Square(4), Pentagon(5), ...?",
    options: ["Circle(0)", "Octagon(8)", "Hexagon(6)", "Star(5)"],
    correctAnswer: 2, // Hexagon(6) (shapes with increasing number of sides)
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 15,
    text: "What number should replace '?' in the sequence: 13, 21, 34, ?",
    options: ["47", "55", "49", "45"],
    correctAnswer: 1, // 55 (Fibonacci-like: add previous two numbers)
    questionType: 'iq',
    responseType: 'multiple-choice'
  }
];

