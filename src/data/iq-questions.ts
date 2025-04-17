
import { Question } from "@/types/iq-test";

export const iqQuestions: Question[] = [
  {
    id: 1,
    text: "What comes next in the sequence: 2, 4, 8, 16, ...?",
    options: ["24", "32", "30", "36"],
    correctAnswer: 1,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 2,
    text: "Which of these shapes is different from the others?",
    options: ["Circle", "Oval", "Square", "Round"],
    correctAnswer: 2,
    questionType: 'iq',
    responseType: 'multiple-choice'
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
    correctAnswer: 0,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 4,
    text: "In which set do the numbers have the strongest relationship?",
    options: ["4, 8, 12", "7, 14, 21", "5, 6, 7", "3, 6, 8"],
    correctAnswer: 1,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 5,
    text: "What letter comes next in the sequence: O, T, T, F, F, S, S, ...?",
    options: ["E", "T", "N", "A"],
    correctAnswer: 0,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 6,
    text: "If you rearrange the letters 'CIFAIPC', you would have the name of a(n):",
    options: ["City", "Animal", "Ocean", "Planet"],
    correctAnswer: 0,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 7,
    text: "Which number should come next in the pattern: 1, 4, 9, 16, 25, ...?",
    options: ["30", "36", "49", "64"],
    correctAnswer: 1,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 8,
    text: "Book is to Reading as Fork is to:",
    options: ["Kitchen", "Eating", "Drawing", "Writing"],
    correctAnswer: 1,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 9,
    text: "If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
    options: ["5 minutes", "100 minutes", "20 minutes", "500 minutes"],
    correctAnswer: 0,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 10,
    text: "Which of the following can be arranged into a 5-letter English word?",
    options: ["H R G S T", "R I L S A", "T O W L N", "W Q R G S"],
    correctAnswer: 1,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 11,
    text: "If all Zips are Zaps, and some Zaps are Zops, then:",
    options: [
      "All Zips are Zops", 
      "Some Zips are Zops", 
      "No Zips are Zops", 
      "Cannot be determined"
    ],
    correctAnswer: 3,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 12,
    text: "Find the odd one out:",
    options: ["Copper", "Tin", "Iron", "Mercury"],
    correctAnswer: 3,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 13,
    text: "What number is missing: 1, 1, 2, 3, 5, 8, 13, __?",
    options: ["15", "18", "21", "24"],
    correctAnswer: 2,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 14,
    text: "Which word does NOT belong with the others?",
    options: ["Index", "Glossary", "Chapter", "Book"],
    correctAnswer: 3,
    questionType: 'iq',
    responseType: 'multiple-choice'
  },
  {
    id: 15,
    text: "If you count from 1 to 100, how many 7's will you encounter?",
    options: ["10", "19", "20", "21"],
    correctAnswer: 2,
    questionType: 'iq',
    responseType: 'multiple-choice'
  }
];
