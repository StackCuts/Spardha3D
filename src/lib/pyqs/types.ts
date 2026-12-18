import type { LocalizedText } from "@/lib/i18n";

export type PyqSubject = "police" | "talathi" | "mpsc";
export type PyqYear = 2026 | 2025 | 2024 | 2023 | 2022;

export type PyqDiagramId = string;

export interface PyqTable {
  headers: LocalizedText[];
  rows: (LocalizedText | string)[][];
}

export interface PyqMcqOption {
  label: "A" | "B" | "C" | "D";
  text: LocalizedText;
}

export interface PyqActivityLine {
  template: LocalizedText;
  isMath?: boolean;
}

export interface PyqAnswerCheck {
  label: LocalizedText;
  accepted: string[];
  placeholder?: string;
}

export interface PyqQuestion {
  id: string;
  label: string;
  marks: number;
  chapterRef: LocalizedText;
  type: "mcq" | "solve" | "activity";
  prompt: LocalizedText;
  subPrompts?: { label: string; text: LocalizedText }[];
  table?: PyqTable;
  diagram?: PyqDiagramId;
  options?: PyqMcqOption[];
  correctOption?: "A" | "B" | "C" | "D";
  answerChecks?: PyqAnswerCheck[];
  activityIntro?: LocalizedText;
  activityLines?: PyqActivityLine[];
  activityBoxes?: LocalizedText[];
  activityBoxChoices?: LocalizedText[][];
  solutionSteps: LocalizedText[];
  solutionTable?: PyqTable;
  solutionDiagram?: PyqDiagramId;
  finalAnswer: LocalizedText;
  markingScheme: LocalizedText;
}

export interface PyqSection {
  id: string;
  shortNav: string;
  title: LocalizedText;
  instruction?: LocalizedText;
  totalMarks: number;
  attemptRule: string;
  maxCountedQuestions?: number;
  questions: PyqQuestion[];
}

export interface PyqPaper {
  id: string;
  year: PyqYear;
  session: LocalizedText;
  examDate: string;
  subject: PyqSubject;
  paperCode: string;
  durationMinutes: number;
  maxMarks: number;
  totalPages?: number;
  highlights: LocalizedText;
  specialNote?: LocalizedText;
  boardNotes: LocalizedText[];
  sections: PyqSection[];
}

export interface PyqVaultEntry {
  id: string;
  year: PyqYear;
  subject: PyqSubject;
  session: LocalizedText;
  paperCode: string;
  maxMarks: number;
  durationMinutes: number;
  highlights: LocalizedText;
  specialNote?: LocalizedText;
  isLive: boolean;
}
