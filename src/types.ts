import { HiddenStrength, ReflectionJournalEntry, QuizQuestion } from "./data/strengthsData";

export interface AppState {
  currentTab: "intro" | "strengths" | "assessment" | "journal";
  selectedStrengthId: string | null;
  reflectionEntries: ReflectionJournalEntry[];
  quizAnswers: Record<string, string>; // questionId -> strengthId selected
  completedQuiz: boolean;
}

export type { HiddenStrength, ReflectionJournalEntry, QuizQuestion };
