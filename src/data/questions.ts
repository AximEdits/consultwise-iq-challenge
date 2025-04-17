
import { Question } from "../types/iq-test";

// This is placeholder data - you'll need to replace with your actual 30 questions
export const questions: Question[] = [
  {
    id: 1,
    text: "What comes next in the sequence: 2, 4, 8, 16, ...?",
    options: ["24", "32", "30", "36"],
    correctAnswer: 1 // Index of the correct answer (32)
  },
  {
    id: 2,
    text: "Which of these shapes is different from the others?",
    options: ["Circle", "Oval", "Square", "Round"],
    correctAnswer: 2 // Index of the correct answer (Square)
  },
  {
    id: 3,
    text: "If all Bloops are Razzies and all Razzies are Lazzies, then...?",
    options: [
      "All Bloops are Lazzies",
      "All Lazzies are Bloops", 
      "No Bloops are Lazzies", 
      "Some Lazzies are not Bloops"
    ],
    correctAnswer: 0 // Index of the correct answer (All Bloops are Lazzies)
  },
  // Adding more placeholder questions to demonstrate the UI
  // You'll need to replace with actual questions
  {
    id: 4,
    text: "In which set do the numbers have the strongest relationship?",
    options: ["4, 8, 12", "7, 14, 21", "5, 6, 7", "3, 6, 8"],
    correctAnswer: 1 // Index of the correct answer (7, 14, 21 - all multiples of 7)
  },
  {
    id: 5,
    text: "What letter comes next in the sequence: O, T, T, F, F, S, S, ...?",
    options: ["E", "T", "N", "A"],
    correctAnswer: 0 // Index of the correct answer (E for Eight)
  },
  // Add more placeholder questions here...
  // In the actual implementation, you'll need all 30 questions
];
