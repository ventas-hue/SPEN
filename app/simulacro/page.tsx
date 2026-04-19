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
import { EXAM_DURATION_MIN, EXAM_TOTAL } from "../../lib/questions";

export default function SimulacroPage() {
  const [state, setState] = useState<UserState | null>(null);
  const [exam, setExam] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [sessionAttempts, setSessionAttempts] = useState<AttemptRecord[]>([]);
  const [phase, setPhase] = useState<"intro" | "quiz" | "results">("intro");
  const [remainingSec, setRemainingSec] = useState(EXAM_DURATION_MIN * 60);
  const startRef = useRef<number>(Date.now());
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  useEffect(() => {
    if (phase !== "quiz") return;
    tickRef.current = setInterval(() => {
      setRemainingSec((s) => {
        if (s <= 1) {
          clearInterval(tickRef.current!);
          setPhase("results");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, [phase]);

  const current = useMemo(() => exam[idx], [exam, idx]);

  if (!state) return null;

  function start() {
    const e = pickSimulacro(state!);
    setExam(e);
    setIdx(0);
    setSessionAttempts([]);
    setRemainingSec(EXAM_DURATION_MIN * 60);
    setPhase("quiz");
    startRef.current = Date.now();
  }

  function handleAnswer(correct: boolean) {
    if (!current || !state) return;
    const timeMs = Date.now() - startRef.current;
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
    setSessionAttempts((prev) => [...prev, attempt]);

    if (idx + 1 >= exam.length) {
      setPhase("results");
    } else {
      setIdx((v) => v + 1);
      startRef.current = Date.now();
    }
  }

  const mm = String(Math.floor(remainingSec / 60)).padStart(2, "0");
  const ss = String(remainingSec % 60).padStart(2, "0");
  const hh = String(Math.floor(remainingSec / 3600)).padStart(2, "0");
  const mmOnly = String(Math.floor((remainingSec % 3600) / 60)).padStart(2, "0");

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
        {phase === "intro" && (
          <div className="card space-y-4">
            <h1 className="text-2xl font-black text-white">
              Simulacro completo · {EXAM_TOTAL} reactivos · {EXAM_DURATION_MIN / 60} horas
            </h1>
            <p className="text-white/70">
              Mezcla real de las 4 áreas. Durante el simulacro no se mostrarán
              respuestas correctas ni explicaciones: se revelarán al final. No
              puedes pausar el cronómetro.
            </p>
            <ul className="list-disc space-y-1 pl-6 text-sm text-white/70">
              <li>Lenguaje y comunicación — 60</li>
              <li>Matemáticas — 30</li>
              <li>Sistema político electoral — 40</li>
              <li>Conocimientos técnicos — 40</li>
            </ul>
            <button className="btn-primary" onClick={start}>
              Iniciar simulacro
            </button>
          </div>
        )}

        {phase === "quiz" && current && (
          <>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm">
              <span className="font-mono text-white/70">
                {idx + 1} / {exam.length}
              </span>
              <span
                className={`font-mono text-base font-bold ${
                  remainingSec < 300 ? "text-rose-400" : "text-white"
                }`}
              >
                {hh}:{mmOnly}:{ss}
              </span>
            </div>
            <QuestionCard
              key={current.id + idx}
              question={current}
              index={idx}
              total={exam.length}
              revealAfterAnswer={false}
              onAnswer={(c) => handleAnswer(c)}
            />
          </>
        )}

        {phase === "results" && (
          <SimulacroResults state={state} attempts={sessionAttempts} />
        )}
      </main>
    </>
  );
}

function SimulacroResults({
  state,
  attempts,
}: {
  state: UserState;
  attempts: AttemptRecord[];
}) {
  const acc = precision(attempts);
  const avg = avgTimeMs(attempts);
  const perf = precisionByArea(attempts);
  const prob = approvalProbability(state);

  return (
    <div className="space-y-5">
      <div className="card">
        <div className="mb-2 text-[11px] uppercase tracking-widest text-accent-400">
          Resultado del simulacro
        </div>
        <h2 className="text-3xl font-black text-white">
          {attempts.filter((a) => a.correct).length}/{attempts.length} ·{" "}
          {Math.round(acc * 100)}%
        </h2>
        <p className="mt-1 text-sm text-white/60">
          Tiempo medio por reactivo: {(avg / 1000).toFixed(1)} s · Probabilidad
          estimada de aprobación: {Math.round(prob * 100)}%
        </p>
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
    </div>
  );
}
