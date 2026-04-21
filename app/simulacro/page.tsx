"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Header } from "../../components/Header";
import { QuestionCard } from "../../components/QuestionCard";
import {
  approvalProbability,
  avgTimeMs,
  inferErrorType,
  pickSimulacro,
  precision,
  precisionByArea,
  labelArea,
} from "../../lib/adaptive";
import { loadState, pushAttempt, saveState } from "../../lib/storage";
import type { AttemptRecord, Question, UserState } from "../../lib/types";
import {
  EXAM_DURATION_MIN,
  EXAM_TOTAL,
  QUESTION_BANK,
} from "../../lib/questions";

type StoredAnswer = {
  selected?: number;
  order?: number[];
  matches?: number[];
  correct?: boolean;
  timeMs: number;
};

type SimSession = {
  examIds: string[];
  answers: Record<number, StoredAnswer>;
  marked: Record<number, boolean>;
  idx: number;
  startedAt: number;
  endsAt: number;
};

const SESSION_KEY = "spen2026.sim.v1";

function loadSession(): SimSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as SimSession;
    if (Date.now() > s.endsAt) return null;
    return s;
  } catch {
    return null;
  }
}

function saveSession(s: SimSession) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(s));
}

function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}

export default function SimulacroPage() {
  const [state, setState] = useState<UserState | null>(null);
  const [session, setSession] = useState<SimSession | null>(null);
  const [phase, setPhase] = useState<"intro" | "quiz" | "results">("intro");
  const [remainingSec, setRemainingSec] = useState(EXAM_DURATION_MIN * 60);
  const startRef = useRef<number>(Date.now());
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setState(loadState());
    const existing = loadSession();
    if (existing) {
      setSession(existing);
    }
  }, []);

  useEffect(() => {
    if (phase !== "quiz" || !session) return;
    const update = () => {
      const left = Math.max(0, Math.floor((session.endsAt - Date.now()) / 1000));
      setRemainingSec(left);
      if (left <= 0) {
        if (tickRef.current) clearInterval(tickRef.current);
        setPhase("results");
      }
    };
    update();
    tickRef.current = setInterval(update, 1000);
    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, [phase, session]);

  const exam: Question[] = useMemo(() => {
    if (!session) return [];
    return session.examIds
      .map((id) => QUESTION_BANK.find((q) => q.id === id))
      .filter(Boolean) as Question[];
  }, [session]);

  const current = session ? exam[session.idx] : undefined;

  if (!state) return null;

  function start() {
    const e = pickSimulacro(state!);
    const startedAt = Date.now();
    const endsAt = startedAt + EXAM_DURATION_MIN * 60 * 1000;
    const s: SimSession = {
      examIds: e.map((q, i) => `${q.id}__${i}`),
      answers: {},
      marked: {},
      idx: 0,
      startedAt,
      endsAt,
    };
    // Map back to real ids by removing suffix for rendering
    const idToQ: Record<string, Question> = {};
    e.forEach((q, i) => {
      idToQ[`${q.id}__${i}`] = q;
    });
    // Store proper ids list (without suffix) for lookup against QUESTION_BANK
    s.examIds = e.map((q) => q.id);
    saveSession(s);
    setSession(s);
    setRemainingSec(EXAM_DURATION_MIN * 60);
    setPhase("quiz");
    startRef.current = Date.now();
  }

  function resume() {
    if (!session) return;
    setPhase("quiz");
    startRef.current = Date.now();
  }

  function abandon() {
    clearSession();
    setSession(null);
    setPhase("intro");
  }

  function recordAnswer(correct: boolean, answer: unknown) {
    if (!session || !current || !state) return;
    const timeMs = Date.now() - startRef.current;
    const stored: StoredAnswer = {
      correct,
      timeMs,
    };
    if (current.type === "directo" || current.type === "completamiento") {
      stored.selected = answer as number;
    } else if (current.type === "ordenamiento") {
      stored.order = answer as number[];
    } else if (current.type === "relacion") {
      stored.matches = answer as number[];
    }

    const nextSession: SimSession = {
      ...session,
      answers: { ...session.answers, [session.idx]: stored },
    };
    saveSession(nextSession);
    setSession(nextSession);

    const attempt: AttemptRecord = {
      questionId: current.id,
      area: current.area,
      type: current.type,
      difficulty: current.difficulty,
      correct,
      timeMs,
      errorType: inferErrorType(current, correct, timeMs),
      at: Date.now(),
    };
    const next = pushAttempt(state, attempt);
    saveState(next);
    setState(next);

    setTimeout(() => goTo(Math.min(nextSession.idx + 1, exam.length - 1), nextSession), 250);
  }

  function goTo(i: number, base?: SimSession) {
    const src = base ?? session;
    if (!src) return;
    const next: SimSession = { ...src, idx: i };
    saveSession(next);
    setSession(next);
    startRef.current = Date.now();
  }

  function toggleMark() {
    if (!session) return;
    const next: SimSession = {
      ...session,
      marked: { ...session.marked, [session.idx]: !session.marked[session.idx] },
    };
    saveSession(next);
    setSession(next);
  }

  function finishNow() {
    if (!confirm("¿Terminar el simulacro ahora? No podrás continuar.")) return;
    setPhase("results");
  }

  const hh = String(Math.floor(remainingSec / 3600)).padStart(2, "0");
  const mmOnly = String(Math.floor((remainingSec % 3600) / 60)).padStart(2, "0");
  const ss = String(remainingSec % 60).padStart(2, "0");

  const answeredCount = session
    ? Object.keys(session.answers).length
    : 0;
  const markedCount = session
    ? Object.values(session.marked).filter(Boolean).length
    : 0;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
        {phase === "intro" && (
          <div className="card space-y-4">
            <h1 className="text-2xl font-black text-white">
              Simulacro completo · {EXAM_TOTAL} reactivos ·{" "}
              {EXAM_DURATION_MIN / 60} horas
            </h1>
            <p className="text-white/70">
              Mezcla real de las 4 áreas. Las respuestas se guardan
              automáticamente; puedes cerrar y reanudar sin perder progreso.
              Durante el simulacro no se mostrarán respuestas correctas ni
              explicaciones (se revelan al final). El cronómetro corre en
              tiempo real.
            </p>
            <ul className="list-disc space-y-1 pl-6 text-sm text-white/70">
              <li>Lenguaje y comunicación — 60</li>
              <li>Matemáticas — 30</li>
              <li>Sistema político electoral — 40</li>
              <li>Conocimientos técnicos — 40</li>
            </ul>
            {session ? (
              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                <div className="mr-auto text-sm text-white/70">
                  Sesión en curso · {answeredCount}/{session.examIds.length}{" "}
                  respondidas · restan{" "}
                  {Math.max(
                    0,
                    Math.floor((session.endsAt - Date.now()) / 60000),
                  )}{" "}
                  min
                </div>
                <button className="btn-primary" onClick={resume}>
                  Reanudar
                </button>
                <button className="btn-ghost" onClick={abandon}>
                  Descartar y nuevo
                </button>
              </div>
            ) : (
              <button className="btn-primary" onClick={start}>
                Iniciar simulacro
              </button>
            )}
          </div>
        )}

        {phase === "quiz" && session && current && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm">
              <div className="flex items-center gap-3">
                <span className="font-mono text-white/70">
                  {session.idx + 1} / {session.examIds.length}
                </span>
                <span className="text-xs text-white/50">
                  {answeredCount} respondidas · {markedCount} marcadas
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono text-base font-bold ${
                    remainingSec < 300 ? "text-rose-400" : "text-white"
                  }`}
                >
                  {hh}:{mmOnly}:{ss}
                </span>
                <button
                  className="rounded-md border border-white/10 px-2 py-1 text-xs hover:bg-white/5"
                  onClick={toggleMark}
                >
                  {session.marked[session.idx] ? "Desmarcar" : "Marcar ⚑"}
                </button>
                <button
                  className="rounded-md border border-rose-400/30 bg-rose-400/10 px-2 py-1 text-xs text-rose-300 hover:bg-rose-400/20"
                  onClick={finishNow}
                >
                  Terminar
                </button>
              </div>
            </div>

            <QuestionCard
              key={current.id + session.idx}
              question={current}
              index={session.idx}
              total={session.examIds.length}
              revealAfterAnswer={false}
              onAnswer={recordAnswer}
              defaultAnswer={session.answers[session.idx]}
            />

            <div className="flex items-center justify-between gap-3">
              <button
                className="btn-secondary"
                disabled={session.idx === 0}
                onClick={() => goTo(session.idx - 1)}
              >
                ← Anterior
              </button>
              <button
                className="btn-secondary"
                disabled={session.idx >= session.examIds.length - 1}
                onClick={() => goTo(session.idx + 1)}
              >
                Siguiente →
              </button>
            </div>

            <NavGrid
              session={session}
              onJump={(i) => goTo(i)}
            />
          </>
        )}

        {phase === "results" && session && (
          <SimulacroResults
            session={session}
            exam={exam}
            state={state}
            onRestart={abandon}
          />
        )}
      </main>
    </>
  );
}

function NavGrid({
  session,
  onJump,
}: {
  session: SimSession;
  onJump: (i: number) => void;
}) {
  return (
    <div className="card">
      <div className="mb-2 flex items-center justify-between text-xs text-white/60">
        <span>Navegación ({session.examIds.length} reactivos)</span>
        <span className="flex items-center gap-3 text-[11px]">
          <Dot color="bg-emerald-500/70" label="respondida" />
          <Dot color="bg-amber-400/70" label="marcada" />
          <Dot color="bg-white/20" label="sin responder" />
        </span>
      </div>
      <div className="grid grid-cols-10 gap-1 md:grid-cols-17 lg:grid-cols-20">
        {session.examIds.map((_, i) => {
          const answered = !!session.answers[i];
          const marked = !!session.marked[i];
          const active = session.idx === i;
          let cls =
            "aspect-square rounded text-[10px] font-mono flex items-center justify-center border transition";
          if (active) cls += " ring-2 ring-accent-400";
          if (marked) cls += " bg-amber-400/30 border-amber-400/60 text-amber-200";
          else if (answered)
            cls += " bg-emerald-500/20 border-emerald-500/40 text-emerald-200";
          else cls += " bg-white/[0.03] border-white/10 text-white/50";
          return (
            <button
              key={i}
              className={cls}
              onClick={() => onJump(i)}
              title={`Reactivo ${i + 1}${answered ? " · respondida" : ""}${
                marked ? " · marcada" : ""
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Dot({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className={`inline-block h-2 w-2 rounded-full ${color}`} />
      {label}
    </span>
  );
}

function SimulacroResults({
  session,
  exam,
  state,
  onRestart,
}: {
  session: SimSession;
  exam: Question[];
  state: UserState;
  onRestart: () => void;
}) {
  const attempts: AttemptRecord[] = exam.map((q, i) => {
    const a = session.answers[i];
    return {
      questionId: q.id,
      area: q.area,
      type: q.type,
      difficulty: q.difficulty,
      correct: !!a?.correct,
      timeMs: a?.timeMs ?? 0,
      at: Date.now(),
    };
  });
  const answered = attempts.filter(
    (_, i) => !!session.answers[i],
  );
  const acc = precision(answered);
  const avg = avgTimeMs(answered);
  const perf = precisionByArea(answered);
  const prob = approvalProbability(state);

  const [filter, setFilter] = useState<
    "all" | "wrong" | "marked" | "unanswered"
  >("wrong");
  const filtered = exam
    .map((q, i) => ({ q, i }))
    .filter(({ i }) => {
      const a = session.answers[i];
      if (filter === "wrong") return a && !a.correct;
      if (filter === "marked") return session.marked[i];
      if (filter === "unanswered") return !a;
      return true;
    });

  return (
    <div className="space-y-5">
      <div className="card">
        <div className="mb-2 text-[11px] uppercase tracking-widest text-accent-400">
          Resultado del simulacro
        </div>
        <h2 className="text-3xl font-black text-white">
          {answered.filter((a) => a.correct).length}/{session.examIds.length} ·{" "}
          {Math.round(
            (answered.filter((a) => a.correct).length /
              session.examIds.length) *
              100,
          )}
          %
        </h2>
        <p className="mt-1 text-sm text-white/60">
          Respondidas: {answered.length} · Tiempo medio:{" "}
          {avg ? (avg / 1000).toFixed(1) : 0} s · Precisión sobre respondidas:{" "}
          {Math.round(acc * 100)}% · Probabilidad estimada:{" "}
          {Math.round(prob * 100)}%
        </p>
        <div className="mt-3 flex gap-2">
          <button className="btn-secondary" onClick={onRestart}>
            Nuevo simulacro
          </button>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
          Rendimiento por área
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {(Object.keys(perf) as (keyof typeof perf)[]).map((a) => {
            const r = perf[a];
            return (
              <div key={a} className="rounded-md bg-white/[0.03] p-3">
                <div className="mb-1 flex justify-between text-xs text-white/60">
                  <span>{labelArea(a)}</span>
                  <span>
                    {r.correct}/{r.total} · {Math.round((r.acc || 0) * 100)}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-accent-500"
                    style={{ width: `${(r.acc || 0) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white/70">
            Revisión detallada
          </h3>
          <div className="flex gap-1 text-xs">
            {(
              [
                ["wrong", "Incorrectas"],
                ["marked", "Marcadas"],
                ["unanswered", "Sin responder"],
                ["all", "Todas"],
              ] as const
            ).map(([k, l]) => (
              <button
                key={k}
                className={`rounded-md border px-2 py-1 ${
                  filter === k
                    ? "border-accent-400 bg-accent-400/10 text-accent-300"
                    : "border-white/10 bg-white/[0.02] text-white/60 hover:bg-white/5"
                }`}
                onClick={() => setFilter(k)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          {filtered.length === 0 && (
            <p className="text-sm text-white/50">Sin reactivos en este filtro.</p>
          )}
          {filtered.map(({ q, i }) => {
            const a = session.answers[i];
            const correct = a?.correct;
            return (
              <details
                key={i}
                className="rounded-lg border border-white/10 bg-white/[0.02] p-3"
              >
                <summary className="cursor-pointer text-sm">
                  <span className="mr-2 font-mono text-white/40">
                    #{i + 1}
                  </span>
                  <span
                    className={
                      correct
                        ? "text-emerald-400"
                        : a
                        ? "text-rose-400"
                        : "text-white/40"
                    }
                  >
                    {correct ? "✓" : a ? "✗" : "—"}
                  </span>
                  <span className="ml-2 text-white/80">
                    {q.prompt.slice(0, 90)}
                    {q.prompt.length > 90 ? "…" : ""}
                  </span>
                </summary>
                <div className="mt-3 space-y-2 text-sm text-white/80">
                  <div className="text-xs text-white/50">
                    {labelArea(q.area)} · {q.topic} · {q.difficulty}
                  </div>
                  {(q.type === "directo" || q.type === "completamiento") && (
                    <div className="space-y-1">
                      {(q as any).options.map((opt: string, oi: number) => {
                        const isCorrect = oi === (q as any).correctIndex;
                        const isPicked = a?.selected === oi;
                        let cls =
                          "rounded-md border px-3 py-1.5 text-sm border-white/10";
                        if (isCorrect)
                          cls =
                            "rounded-md border px-3 py-1.5 text-sm border-emerald-400/50 bg-emerald-400/10 text-emerald-100";
                        else if (isPicked)
                          cls =
                            "rounded-md border px-3 py-1.5 text-sm border-rose-400/50 bg-rose-400/10 text-rose-100";
                        return (
                          <div key={oi} className={cls}>
                            <span className="mr-2 font-mono text-white/50">
                              {String.fromCharCode(65 + oi)}.
                            </span>
                            {opt}
                          </div>
                        );
                      })}
                    </div>
                  )}
                  <div className="mt-2 rounded-md border border-accent-400/30 bg-accent-400/5 p-3">
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-accent-400">
                      Explicación
                    </div>
                    <p className="text-sm leading-relaxed">{q.explanation}</p>
                    {q.trap && (
                      <p className="mt-2 text-xs text-amber-200/90">
                        <b>Trampa:</b> {q.trap}
                      </p>
                    )}
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}
