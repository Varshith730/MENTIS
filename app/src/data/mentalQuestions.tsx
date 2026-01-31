export type QuestionType = "depression" | "anxiety" | "stress";

export interface MentalQuestion {
  id: number;
  type: QuestionType;
  question: string;
  options: { text: string; score: number }[];
}

export const mentalQuestions: MentalQuestion[] = [
  // 🔵 DEPRESSION (4)
  {
    id: 1,
    type: "depression",
    question: "Do you feel little interest or pleasure in doing things?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Several days", score: 1 },
      { text: "More than half the days", score: 2 },
      { text: "Nearly every day", score: 3 },
    ],
  },
  {
    id: 2,
    type: "depression",
    question: "Do you feel down, depressed, or hopeless?",
    options: [
      { text: "Never", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Almost always", score: 3 },
    ],
  },
  {
    id: 3,
    type: "depression",
    question: "Do you feel tired or have little energy?",
    options: [
      { text: "Rarely", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Most days", score: 2 },
      { text: "Every day", score: 3 },
    ],
  },
  {
    id: 4,
    type: "depression",
    question: "Do you feel bad about yourself or feel like a failure?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Occasionally", score: 1 },
      { text: "Frequently", score: 2 },
      { text: "Constantly", score: 3 },
    ],
  },

  // 🟡 ANXIETY (3)
  {
    id: 5,
    type: "anxiety",
    question: "Do you feel nervous, anxious, or on edge?",
    options: [
      { text: "Never", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 },
    ],
  },
  {
    id: 6,
    type: "anxiety",
    question: "Do you have trouble relaxing?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "A little", score: 1 },
      { text: "Quite a lot", score: 2 },
      { text: "Extremely", score: 3 },
    ],
  },
  {
    id: 7,
    type: "anxiety",
    question: "Do you worry too much about different things?",
    options: [
      { text: "Never", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Most of the time", score: 2 },
      { text: "All the time", score: 3 },
    ],
  },

  // 🔴 STRESS (3)
  {
    id: 8,
    type: "stress",
    question: "Do you feel overwhelmed by responsibilities?",
    options: [
      { text: "Not at all", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Almost always", score: 3 },
    ],
  },
  {
    id: 9,
    type: "stress",
    question: "Do you feel pressure that is hard to manage?",
    options: [
      { text: "Rarely", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Frequently", score: 2 },
      { text: "Constantly", score: 3 },
    ],
  },
  {
    id: 10,
    type: "stress",
    question: "Do you feel mentally exhausted?",
    options: [
      { text: "Never", score: 0 },
      { text: "Occasionally", score: 1 },
      { text: "Often", score: 2 },
      { text: "Every day", score: 3 },
    ],
  },
];
