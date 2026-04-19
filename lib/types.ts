export type Area =
  | "lenguaje"
  | "matematicas"
  | "sistema_electoral"
  | "tecnicos";

export type QuestionType =
  | "directo"
  | "completamiento"
  | "ordenamiento"
  | "relacion";

export type Difficulty = "basico" | "medio" | "alto" | "experto";

export type ErrorType =
  | "conceptual"
  | "interpretacion"
  | "distraccion"
  | "estrategia"
  | "presion";

export type Mode = "bloque" | "simulacro" | "bestia" | "leyenda";

export interface BaseQuestion {
  id: string;
  area: Area;
  type: QuestionType;
  difficulty: Difficulty;
  prompt: string;
  context?: string;
  explanation: string;
  distractorExplanations?: Record<string, string>;
  trap?: string;
  tags?: string[];
  topic: string;
}

export interface DirectQuestion extends BaseQuestion {
  type: "directo" | "completamiento";
  options: string[];
  correctIndex: number;
}

export interface OrderQuestion extends BaseQuestion {
  type: "ordenamiento";
  items: string[];
  correctOrder: number[];
}

export interface MatchQuestion extends BaseQuestion {
  type: "relacion";
  left: string[];
  right: string[];
  correctMap: number[];
}

export type Question = DirectQuestion | OrderQuestion | MatchQuestion;

export interface AttemptRecord {
  questionId: string;
  area: Area;
  type: QuestionType;
  difficulty: Difficulty;
  correct: boolean;
  timeMs: number;
  errorType?: ErrorType;
  at: number;
}

export interface UserState {
  level: Difficulty | "auto";
  mode: Mode;
  attempts: AttemptRecord[];
  seenIds: string[];
  srs: Record<string, { dueAt: number; interval: number; lapses: number }>;
  streakCorrect: number;
  streakWrong: number;
  lastUpdated: number;
}
