export type Question = {
  id: number;
  category: "Depression" | "Anxiety" | "Stress";
  question: string;
  options: { label: string; score: number }[];
};

export const mentalHealthQuestions: Question[] = [
  // ---------- DEPRESSION ----------
  {
    id: 1,
    category: "Depression",
    question: "How often have you felt little interest or pleasure in doing things?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: 2,
    category: "Depression",
    question: "How often have you felt hopeless or down?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: 3,
    category: "Depression",
    question: "How often have you felt tired or had very low energy?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },

  // ---------- ANXIETY ----------
  {
    id: 4,
    category: "Anxiety",
    question: "How often have you felt nervous, anxious, or on edge?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: 5,
    category: "Anxiety",
    question: "How often were you unable to stop worrying?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: 6,
    category: "Anxiety",
    question: "How often did you feel afraid something awful might happen?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },

  // ---------- STRESS ----------
  {
    id: 7,
    category: "Stress",
    question: "How often did you feel overwhelmed by responsibilities?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: 8,
    category: "Stress",
    question: "How often did you have difficulty relaxing?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: 9,
    category: "Stress",
    question: "How often did you feel irritable or easily annoyed?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: 10,
    category: "Stress",
    question: "How often did stress affect your sleep?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
];
