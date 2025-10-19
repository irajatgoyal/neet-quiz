import { Question } from '../types/quiz';

export const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
    correctAnswer: 1,
    explanation: "Mitochondria is responsible for producing ATP (energy) for the cell.",
    subject: "Biology"
  },
  {
    id: 2,
    question: "Which is the smallest unit of life?",
    options: ["Atom", "Molecule", "Cell", "Organ"],
    correctAnswer: 2,
    explanation: "The cell is the smallest functional unit of life.",
    subject: "Biology"
  },
  {
    id: 3,
    question: "What is the chemical formula of water?",
    options: ["H2O", "CO2", "O2", "H2O2"],
    correctAnswer: 0,
    explanation: "Water is made of 2 hydrogen atoms and 1 oxygen atom.",
    subject: "Chemistry"
  },
  {
    id: 4,
    question: "What is the speed of light?",
    options: ["3 × 10^8 m/s", "3 × 10^6 m/s", "3 × 10^10 m/s", "3 × 10^7 m/s"],
    correctAnswer: 0,
    explanation: "The speed of light in vacuum is approximately 3 × 10^8 meters per second.",
    subject: "Physics"
  },
  {
    id: 5,
    question: "Which organelle is responsible for protein synthesis?",
    options: ["Nucleus", "Ribosome", "Endoplasmic reticulum", "Mitochondria"],
    correctAnswer: 1,
    explanation: "Ribosomes are responsible for translating mRNA into proteins.",
    subject: "Biology"
  }
];