"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Header } from "../../components/Header";
import { CommandBar } from "../../components/CommandBar";
import { QuestionCard } from "../../components/QuestionCard";
import { BlockResults } from "../../components/BlockResults";
import {
  autoMode,
  inferErrorType,
  pickBlock,
  resolveTargetDifficulty,
} from "../../lib/adaptive";
import { loadState, pushAttempt, resetState, saveState } from "../../lib/storage";
import { applyCommand } from "../../lib/commands";
import type { AttemptRecord, Question, UserState } from "../../lib/types";

const BLOCK_SIZE = 5;

export default function EntrenamientoPage() {
  const [state, setState] = useState<UserState | null>(null);
  const [block, setBlock] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [blockAttempts, setBlockAttempts] = useState<AttemptRecord[]>([]);
  const [phase, setPhase] = useState<"quiz" | "results">("quiz");
  const startRef = useRef<number>(Date.now());

  useEffect(() => {
    const s = loadState();
    setState(s);
    setBlock(pickBlock(s, BLOCK_SIZE));
    startRef.current = Date.now();
  }, []);

  const current = useMemo(() => block[idx], [block, idx]);

  if (!state) return null;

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
    setBlockAttempts((prev) => [...prev, attempt]);

    setTimeout(() => {
      if (idx + 1 >= block.length) {
        setPhase("results");
      } else {
        setIdx((v) => v + 1);
        startRef.current = Date.now();
      }
    }, 1500);
  }

  function nextBlock() {
    if (!state) return;
    const auto = autoMode(state);
    const nextState = { ...state, mode: auto };
    saveState(nextState);
    setState(nextState);
    setBlockAttempts([]);
    setBlock(pickBlock(nextState, BLOCK_SIZE));
    setIdx(0);
    setPhase("quiz");
    startRef.current = Date.now();
  }

  const targetLevel = resolveTargetDifficulty(state);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/50">
          <span>Entrenamiento · bloque de {BLOCK_SIZE}</span>
          <span>nivel interno: {targetLevel} · modo: {state.mode}</span>
        </div>

        {phase === "quiz" && current && (
          <QuestionCard
            key={current.id + idx}
            question={current}
            index={idx}
            total={block.length}
            revealAfterAnswer
            onAnswer={(c) => handleAnswer(c)}
          />
        )}

        {phase === "results" && (
          <BlockResults
            state={state}
            blockAttempts={blockAttempts}
            onContinue={nextBlock}
          />
        )}
      </main>
      <CommandBar
        onCommand={(cmd) => {
          if (cmd === "reset") {
            const s = resetState();
            setState(s);
            setBlock(pickBlock(s, BLOCK_SIZE));
            setIdx(0);
            setBlockAttempts([]);
            setPhase("quiz");
            startRef.current = Date.now();
            return;
          }
          const next = applyCommand(state, cmd);
          saveState(next);
          setState(next);
        }}
      />
    </>
  );
}
