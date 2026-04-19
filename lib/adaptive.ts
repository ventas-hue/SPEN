import type {
  AttemptRecord,
  Area,
  Difficulty,
  ErrorType,
  Mode,
  Question,
  UserState,
} from "./types";
import { QUESTION_BANK, EXAM_DISTRIBUTION } from "./questions";

const DIFF_ORDER: Difficulty[] = ["basico", "medio", "alto", "experto"];

export function precision(attempts: AttemptRecord[]): number {
  if (!attempts.length) return 0;
  const c = attempts.filter((a) => a.correct).length;
  return c / attempts.length;
}

export function precisionByArea(attempts: AttemptRecord[]) {
  const areas: Area[] = ["lenguaje", "matematicas", "sistema_electoral", "tecnicos"];
  const out: Record<Area, { total: number; correct: number; acc: number }> = {
    lenguaje: { total: 0, correct: 0, acc: 0 },
    matematicas: { total: 0, correct: 0, acc: 0 },
    sistema_electoral: { total: 0, correct: 0, acc: 0 },
    tecnicos: { total: 0, correct: 0, acc: 0 },
  };
  for (const a of attempts) {
    out[a.area].total++;
    if (a.correct) out[a.area].correct++;
  }
  for (const area of areas) {
    const r = out[area];
    r.acc = r.total ? r.correct / r.total : 0;
  }
  return out;
}

export function avgTimeMs(attempts: AttemptRecord[]): number {
  if (!attempts.length) return 0;
  return attempts.reduce((s, a) => s + a.timeMs, 0) / attempts.length;
}

export function dominantErrorType(attempts: AttemptRecord[]): ErrorType | null {
  const wrong = attempts.filter((a) => !a.correct && a.errorType);
  if (!wrong.length) return null;
  const counts = new Map<ErrorType, number>();
  for (const w of wrong) {
    counts.set(w.errorType!, (counts.get(w.errorType!) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
}

export function inferErrorType(
  q: Question,
  correct: boolean,
  timeMs: number,
): ErrorType | undefined {
  if (correct) return undefined;
  if (timeMs < 8000) return "distraccion";
  if (timeMs > 120000) return "presion";
  if (q.difficulty === "experto" || q.difficulty === "alto") return "conceptual";
  if (q.type === "ordenamiento" || q.type === "relacion") return "estrategia";
  return "interpretacion";
}

export function approvalProbability(state: UserState): number {
  const acc = precision(state.attempts);
  const avg = avgTimeMs(state.attempts);
  if (!state.attempts.length) return 0;
  const timeScore = avg === 0 ? 0.5 : Math.max(0, Math.min(1, 1 - (avg - 60000) / 120000));
  const streakPenalty = Math.max(0, Math.min(0.15, state.streakWrong * 0.03));
  const raw = acc * 0.75 + timeScore * 0.25 - streakPenalty;
  return Math.max(0, Math.min(0.99, raw));
}

export function resolveTargetDifficulty(state: UserState): Difficulty {
  if (state.level !== "auto") return state.level as Difficulty;
  const recent = state.attempts.slice(-10);
  if (recent.length < 3) return "medio";
  const acc = precision(recent);
  if (acc >= 0.85) return "experto";
  if (acc >= 0.7) return "alto";
  if (acc >= 0.5) return "medio";
  return "basico";
}

export function autoMode(state: UserState): Mode {
  if (state.mode === "simulacro") return "simulacro";
  const recent = state.attempts.slice(-15);
  const acc = precision(recent);
  if (recent.length >= 10 && acc >= 0.9) return "leyenda";
  if (recent.length >= 8 && acc >= 0.75) return "bestia";
  if (acc < 0.5 && recent.length >= 3) return "bloque";
  return state.mode;
}

function shuffle<T>(arr: T[], seed?: number): T[] {
  const a = [...arr];
  let s = seed ?? Date.now();
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickBlock(state: UserState, size = 5): Question[] {
  const target = resolveTargetDifficulty(state);
  const seen = new Set(state.seenIds);
  const pool = QUESTION_BANK.filter((q) => !seen.has(q.id));
  const basePool = pool.length >= size ? pool : QUESTION_BANK;

  const perfByArea = precisionByArea(state.attempts);
  const weakest = (Object.keys(perfByArea) as Area[])
    .filter((a) => perfByArea[a].total >= 2 && perfByArea[a].acc < 0.6)
    .sort((a, b) => perfByArea[a].acc - perfByArea[b].acc);

  const selected: Question[] = [];
  const difficultyBuckets: Difficulty[] = (() => {
    const idx = DIFF_ORDER.indexOf(target);
    return [
      DIFF_ORDER[Math.max(0, idx - 1)],
      target,
      target,
      DIFF_ORDER[Math.min(DIFF_ORDER.length - 1, idx + 1)],
    ];
  })();

  const ranked = shuffle(basePool).sort((a, b) => {
    const aw = weakest.includes(a.area) ? 0 : 1;
    const bw = weakest.includes(b.area) ? 0 : 1;
    if (aw !== bw) return aw - bw;
    const ad = Math.abs(DIFF_ORDER.indexOf(a.difficulty) - DIFF_ORDER.indexOf(target));
    const bd = Math.abs(DIFF_ORDER.indexOf(b.difficulty) - DIFF_ORDER.indexOf(target));
    return ad - bd;
  });

  const usedAreas = new Set<Area>();
  for (const q of ranked) {
    if (selected.length >= size) break;
    if (selected.length < 2 || !usedAreas.has(q.area) || selected.length >= size - 1) {
      selected.push(q);
      usedAreas.add(q.area);
    }
  }

  while (selected.length < size) {
    const left = QUESTION_BANK.find((q) => !selected.includes(q));
    if (!left) break;
    selected.push(left);
  }

  return shuffle(selected.slice(0, size));
}

export function pickSimulacro(state: UserState): Question[] {
  const byArea: Record<Area, Question[]> = {
    lenguaje: [],
    matematicas: [],
    sistema_electoral: [],
    tecnicos: [],
  };
  for (const q of QUESTION_BANK) byArea[q.area].push(q);

  const out: Question[] = [];
  (Object.keys(EXAM_DISTRIBUTION) as Area[]).forEach((area) => {
    const need = EXAM_DISTRIBUTION[area];
    const pool = shuffle(byArea[area]);
    const picked: Question[] = [];
    while (picked.length < need) {
      picked.push(pool[picked.length % pool.length]);
    }
    out.push(...picked.slice(0, need));
  });
  return shuffle(out);
}

export function planRecommendations(state: UserState) {
  const perf = precisionByArea(state.attempts);
  const errType = dominantErrorType(state.attempts);
  const target = resolveTargetDifficulty(state);
  const recs: { title: string; detail: string; priority: number }[] = [];

  (Object.keys(perf) as Area[]).forEach((area) => {
    const r = perf[area];
    if (r.total >= 2 && r.acc < 0.65) {
      recs.push({
        title: `Reforzar ${labelArea(area)}`,
        detail: `Precisión actual ${(r.acc * 100).toFixed(0)}%. Interleaving focalizado en esta área.`,
        priority: Math.round((0.65 - r.acc) * 100),
      });
    }
  });

  if (errType) {
    recs.push({
      title: `Corregir error tipo: ${labelError(errType)}`,
      detail: errorRemediation(errType),
      priority: 50,
    });
  }

  const avg = avgTimeMs(state.attempts);
  if (avg > 90000) {
    recs.push({
      title: "Reducir tiempo por reactivo",
      detail:
        "Aplicar lectura estratégica, eliminación rápida de distractores y control de releer.",
      priority: 40,
    });
  }

  if (!recs.length) {
    recs.push({
      title: "Activar presión avanzada",
      detail: `Nivel objetivo: ${target}. Siguiente bloque con trampas y casos complejos.`,
      priority: 30,
    });
  }

  return recs.sort((a, b) => b.priority - a.priority).slice(0, 6);
}

export function labelArea(a: Area) {
  return (
    {
      lenguaje: "Lenguaje y Comunicación",
      matematicas: "Matemáticas",
      sistema_electoral: "Sistema Político Electoral",
      tecnicos: "Conocimientos Técnicos",
    } as const
  )[a];
}

export function labelError(e: ErrorType) {
  return (
    {
      conceptual: "Error conceptual",
      interpretacion: "Error de interpretación",
      distraccion: "Error por distracción",
      estrategia: "Error estratégico",
      presion: "Error por presión/tiempo",
    } as const
  )[e];
}

function errorRemediation(e: ErrorType) {
  switch (e) {
    case "conceptual":
      return "Reforzar el concepto con active recall y micro-lectura dirigida al fundamento normativo.";
    case "interpretacion":
      return "Practicar lectura estratégica: identificar verbo rector, condicionales y alcance.";
    case "distraccion":
      return "Respirar, reducir velocidad en reactivos cortos y releer enunciado completo.";
    case "estrategia":
      return "Aplicar eliminación de distractores y verificar orden/relación con dos extremos.";
    case "presion":
      return "Entrenar bajo tiempo cronometrado con control de ansiedad (caja 4-4-4).";
  }
}
