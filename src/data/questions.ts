
import { Question } from "../types/iq-test";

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
  {
    id: 6,
    text: "If you rearrange the letters 'CIFAIPC', you would have the name of a(n):",
    options: ["City", "Animal", "Ocean", "Planet"],
    correctAnswer: 0 // Index of the correct answer (PACIFIC - Ocean)
  },
  {
    id: 7,
    text: "Which number should come next in the pattern: 1, 4, 9, 16, 25, ...?",
    options: ["30", "36", "49", "64"],
    correctAnswer: 1 // Index of the correct answer (36 = 6²)
  },
  {
    id: 8,
    text: "Book is to Reading as Fork is to:",
    options: ["Kitchen", "Eating", "Drawing", "Writing"],
    correctAnswer: 1 // Index of the correct answer (Eating)
  },
  {
    id: 9,
    text: "If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
    options: ["5 minutes", "100 minutes", "20 minutes", "500 minutes"],
    correctAnswer: 0 // Index of the correct answer (5 minutes)
  },
  {
    id: 10,
    text: "Which of the following can be arranged into a 5-letter English word?",
    options: ["H R G S T", "R I L S A", "T O W L N", "W Q R G S"],
    correctAnswer: 1 // Index of the correct answer (RAILS)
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
    correctAnswer: 3 // Index of the correct answer (Cannot be determined)
  },
  {
    id: 12,
    text: "Find the odd one out:",
    options: ["Copper", "Tin", "Iron", "Mercury"],
    correctAnswer: 3 // Index of the correct answer (Mercury - liquid at room temperature)
  },
  {
    id: 13,
    text: "What number is missing: 1, 1, 2, 3, 5, 8, 13, __?",
    options: ["15", "18", "21", "24"],
    correctAnswer: 2 // Index of the correct answer (21 - Fibonacci sequence)
  },
  {
    id: 14,
    text: "Which word does NOT belong with the others?",
    options: ["Index", "Glossary", "Chapter", "Book"],
    correctAnswer: 3 // Index of the correct answer (Book - the rest are parts of a book)
  },
  {
    id: 15,
    text: "If you count from 1 to 100, how many 7's will you encounter?",
    options: ["10", "19", "20", "21"],
    correctAnswer: 2 // Index of the correct answer (20 - 7, 17, 27, 37, 47, 57, 67, 70-79, 87, 97)
  },
  {
    id: 16,
    text: "Complete the analogy: Pen is to Poet as Brush is to:",
    options: ["Painting", "Artist", "Easel", "Color"],
    correctAnswer: 1 // Index of the correct answer (Artist)
  },
  {
    id: 17,
    text: "If 5 cats can catch 5 mice in 5 minutes, how many cats would be needed to catch 100 mice in 100 minutes?",
    options: ["5 cats", "25 cats", "100 cats", "500 cats"],
    correctAnswer: 0 // Index of the correct answer (5 cats)
  },
  {
    id: 18,
    text: "Which number should replace the question mark? 1, 2, 6, 24, ?",
    options: ["48", "96", "120", "720"],
    correctAnswer: 2 // Index of the correct answer (120 - factorial sequence)
  },
  {
    id: 19,
    text: "If APPLE is coded as 1-16-16-12-5, how is ORANGE coded?",
    options: ["15-18-1-14-7-5", "14-17-0-13-6-4", "16-19-2-15-8-6", "15-17-0-13-7-5"],
    correctAnswer: 0 // Index of the correct answer (15-18-1-14-7-5)
  },
  {
    id: 20,
    text: "Which shape would complete the sequence?",
    options: ["Circle", "Triangle", "Square", "Pentagon"],
    correctAnswer: 1 // Index of the correct answer (Triangle)
  },
  {
    id: 21,
    text: "A is to Z as 1 is to:",
    options: ["26", "0", "25", "27"],
    correctAnswer: 0 // Index of the correct answer (26)
  },
  {
    id: 22,
    text: "What is the next letter in the sequence: B, E, H, K, ...?",
    options: ["M", "N", "O", "P"],
    correctAnswer: 1 // Index of the correct answer (N - skip 2 letters each time)
  },
  {
    id: 23,
    text: "Which statement follows logically from these premises: All birds have wings. Penguins are birds.",
    options: [
      "Penguins can fly", 
      "Penguins have wings", 
      "All winged creatures are birds", 
      "Wings enable flight"
    ],
    correctAnswer: 1 // Index of the correct answer (Penguins have wings)
  },
  {
    id: 24,
    text: "If RED is 27 and BLUE is 29, what is GREEN?",
    options: ["32", "38", "42", "47"],
    correctAnswer: 3 // Index of the correct answer (47 - sum of letter positions in alphabet)
  },
  {
    id: 25,
    text: "Complete the pattern: 16, 8, 4, 2, ...?",
    options: ["0", "1", "0.5", "1.5"],
    correctAnswer: 1 // Index of the correct answer (1 - divide by 2 each time)
  },
  {
    id: 26,
    text: "If a plane crashes on the border between the USA and Canada, where do they bury the survivors?",
    options: [
      "USA", 
      "Canada", 
      "The country they are citizens of", 
      "You don't bury survivors"
    ],
    correctAnswer: 3 // Index of the correct answer (You don't bury survivors)
  },
  {
    id: 27,
    text: "How many times can you subtract the number 5 from 25?",
    options: ["5 times", "4 times", "20 times", "1 time"],
    correctAnswer: 3 // Index of the correct answer (1 time - after that you're subtracting from 20, not 25)
  },
  {
    id: 28,
    text: "If it takes 3 people to dig 3 holes in 3 hours, how many people would it take to dig half a hole in 1 hour?",
    options: ["1/6 people", "1/2 people", "1 person", "You can't dig half a hole"],
    correctAnswer: 3 // Index of the correct answer (You can't dig half a hole)
  },
  {
    id: 29,
    text: "Find the missing number: 10, 12, 14, 18, 24, ...?",
    options: ["32", "30", "36", "40"],
    correctAnswer: 0 // Index of the correct answer (32 - differences are +2, +2, +4, +6, +8)
  },
  {
    id: 30,
    text: "Complete the sequence: Triangle has 3 sides, Rectangle has 4 sides, Pentagon has 5 sides, Hexagon has 6 sides, Octagon has ___ sides?",
    options: ["7 sides", "8 sides", "10 sides", "12 sides"],
    correctAnswer: 1 // Index of the correct answer (8 sides)
  }
];
