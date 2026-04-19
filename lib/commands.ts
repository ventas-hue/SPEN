import type { UserState, Difficulty, Mode } from "./types";

const LEVELS = ["basico", "medio", "alto", "experto"] as const;
const MODES = ["bloque", "simulacro", "bestia", "leyenda"] as const;

const SYNONYMS: Record<string, string> = {
  básico: "basico",
  "nivel básico": "basico",
  "nivel basico": "basico",
  "nivel medio": "medio",
  "nivel alto": "alto",
  "nivel experto": "experto",
  "modo bestia": "bestia",
  "modo leyenda": "leyenda",
  "modo simulacro": "simulacro",
  "modo bloque": "bloque",
  auto: "auto",
  automatico: "auto",
  automático: "auto",
  reset: "reset",
  reiniciar: "reset",
};

export function applyCommand(state: UserState, raw: string): UserState {
  const normalized = SYNONYMS[raw] ?? raw;
  if (normalized === "auto") return { ...state, level: "auto" };
  if (normalized === "reset") return state;
  if ((LEVELS as readonly string[]).includes(normalized)) {
    return { ...state, level: normalized as Difficulty };
  }
  if ((MODES as readonly string[]).includes(normalized)) {
    return { ...state, mode: normalized as Mode };
  }
  return state;
}
