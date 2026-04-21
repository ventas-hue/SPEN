"use client";

import { useEffect, useMemo, useState } from "react";
import type { Question } from "../lib/types";
import { labelArea } from "../lib/adaptive";

type Props = {
  question: Question;
  index: number;
  total: number;
  revealAfterAnswer: boolean;
  onAnswer: (correct: boolean, answer: unknown) => void;
  defaultAnswer?: { selected?: number; order?: number[]; matches?: number[] };
  showConfidence?: boolean;
  onConfidence?: (confident: boolean) => void;
};

export function QuestionCard({
  question,
  index,
  total,
  revealAfterAnswer,
  onAnswer,
  defaultAnswer,
  showConfidence = false,
  onConfidence,
}: Props) {
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<number | null>(
    defaultAnswer?.selected ?? null,
  );
  const [order, setOrder] = useState<number[]>(() =>
    defaultAnswer?.order && question.type === "ordenamiento"
      ? defaultAnswer.order
      : question.type === "ordenamiento"
      ? shuffleIdx(question.items.length)
      : [],
  );
  const [matches, setMatches] = useState<number[]>(() =>
    defaultAnswer?.matches && question.type === "relacion"
      ? defaultAnswer.matches
      : question.type === "relacion"
      ? question.left.map(() => -1)
      : [],
  );

  const isDirect =
    question.type === "directo" || question.type === "completamiento";
  const isOrder = question.type === "ordenamiento";
  const isMatch = question.type === "relacion";

  const rightShuffled = useMemo(() => {
    if (!isMatch) return [];
    const idx = shuffleIdx(question.right.length);
    return idx.map((i) => ({ label: question.right[i], originalIndex: i }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  function submitDirect(i: number) {
    if (answered) return;
    setSelected(i);
    const ok = i === (question as any).correctIndex;
    setAnswered(true);
    onAnswer(ok, i);
  }

  function submitOrder() {
    if (answered) return;
    const correct =
      isOrder &&
      order.length === (question as any).correctOrder.length &&
      order.every((v, idx) => v === (question as any).correctOrder[idx]);
    setAnswered(true);
    onAnswer(!!correct, order);
  }

  function submitMatch() {
    if (answered) return;
    const correct =
      isMatch &&
      matches.every((v, i) => v === (question as any).correctMap[i]);
    setAnswered(true);
    onAnswer(!!correct, matches);
  }

  // Keyboard shortcuts: 1-4 or A-D for direct/completamiento, Enter for order/match
  useEffect(() => {
    if (answered) return;
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      if (isDirect) {
        const opts = (question as any).options as string[];
        const k = e.key.toLowerCase();
        const num = parseInt(k, 10);
        if (!isNaN(num) && num >= 1 && num <= opts.length) {
          e.preventDefault();
          submitDirect(num - 1);
          return;
        }
        const code = k.charCodeAt(0);
        const aCode = "a".charCodeAt(0);
        if (code >= aCode && code < aCode + opts.length) {
          e.preventDefault();
          submitDirect(code - aCode);
          return;
        }
      }
      if (isOrder && e.key === "Enter") {
        e.preventDefault();
        submitOrder();
      }
      if (isMatch && e.key === "Enter" && matches.every((m) => m !== -1)) {
        e.preventDefault();
        submitMatch();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answered, question.id, order, matches]);

  return (
    <div className="card">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-white/60">
          {labelArea(question.area)}
        </span>
        <span className="text-white/40">
          {index + 1} / {total} · {question.topic}
        </span>
      </div>

      {question.context && (
        <div className="mb-3 rounded-md border border-white/5 bg-black/30 p-3 text-sm text-white/70">
          {question.context}
        </div>
      )}

      <h2 className="mb-4 text-lg font-semibold leading-snug text-white">
        {question.prompt}
      </h2>

      {isDirect && (
        <div className="flex flex-col gap-2">
          {(question as any).options.map((opt: string, i: number) => {
            const correct = i === (question as any).correctIndex;
            const isSelected = selected === i;
            let cls = "option-btn";
            if (answered) {
              if (correct) cls += " correct";
              else if (isSelected) cls += " incorrect";
              cls += " disabled";
            } else if (isSelected) cls += " selected";
            return (
              <button
                key={i}
                onClick={() => submitDirect(i)}
                className={cls}
                disabled={answered}
                aria-label={`Opción ${String.fromCharCode(65 + i)}`}
              >
                <span className="mr-2 font-mono text-white/50">
                  {String.fromCharCode(65 + i)}.
                </span>
                {opt}
              </button>
            );
          })}
          {!answered && (
            <div className="mt-1 text-[11px] text-white/40">
              Atajos: presiona{" "}
              <kbd className="rounded bg-white/10 px-1">1</kbd>–
              <kbd className="rounded bg-white/10 px-1">
                {(question as any).options.length}
              </kbd>{" "}
              o <kbd className="rounded bg-white/10 px-1">A</kbd>–
              <kbd className="rounded bg-white/10 px-1">
                {String.fromCharCode(64 + (question as any).options.length)}
              </kbd>
            </div>
          )}
        </div>
      )}

      {isOrder && (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-white/60">
            Reordena con las flechas ↑ ↓. Presiona{" "}
            <kbd className="rounded bg-white/10 px-1">Enter</kbd> para enviar.
          </p>
          {order.map((origIdx, pos) => (
            <div
              key={pos}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2"
            >
              <span className="font-mono text-xs text-white/40">
                {pos + 1}.
              </span>
              <span className="flex-1 text-sm">
                {(question as any).items[origIdx]}
              </span>
              <button
                className="btn-ghost px-2 py-1 text-sm"
                onClick={() => moveItem(pos, -1, setOrder)}
                disabled={answered || pos === 0}
                aria-label="Subir"
              >
                ↑
              </button>
              <button
                className="btn-ghost px-2 py-1 text-sm"
                onClick={() => moveItem(pos, +1, setOrder)}
                disabled={answered || pos === order.length - 1}
                aria-label="Bajar"
              >
                ↓
              </button>
            </div>
          ))}
          {!answered && (
            <button
              className="btn-primary mt-2 self-start"
              onClick={submitOrder}
            >
              Enviar orden
            </button>
          )}
        </div>
      )}

      {isMatch && (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-white/60">
            Asigna a cada elemento de la izquierda una opción de la derecha.
          </p>
          {(question as any).left.map((leftLabel: string, i: number) => (
            <div
              key={i}
              className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] p-3"
            >
              <div className="w-full font-medium text-white/90 md:w-1/2">
                {i + 1}. {leftLabel}
              </div>
              <select
                className="flex-1 rounded-md border border-white/10 bg-black/40 px-2 py-1 text-sm"
                value={matches[i]}
                disabled={answered}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setMatches((prev) => {
                    const n = [...prev];
                    n[i] = v;
                    return n;
                  });
                }}
              >
                <option value={-1}>— elegir —</option>
                {rightShuffled.map((r, idx) => (
                  <option key={idx} value={r.originalIndex}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
          {!answered && (
            <button
              className="btn-primary self-start"
              disabled={matches.some((m) => m === -1)}
              onClick={submitMatch}
            >
              Enviar relación
            </button>
          )}
        </div>
      )}

      {showConfidence && answered && onConfidence && (
        <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
          <span>Confianza:</span>
          <button
            className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 text-emerald-300 hover:bg-emerald-400/20"
            onClick={() => onConfidence(true)}
          >
            Seguro
          </button>
          <button
            className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-1 text-amber-300 hover:bg-amber-400/20"
            onClick={() => onConfidence(false)}
          >
            No seguro
          </button>
        </div>
      )}

      {answered && revealAfterAnswer && (
        <div className="mt-5 rounded-lg border border-accent-400/30 bg-accent-400/5 p-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent-400">
            Explicación estratégica
          </div>
          <p className="mb-2 text-sm leading-relaxed text-white/90">
            {question.explanation}
          </p>
          {question.trap && (
            <p className="mb-2 text-sm text-amber-200/90">
              <b>Trampa detectada:</b> {question.trap}
            </p>
          )}
          {isDirect && (question as any).distractorExplanations && (
            <ul className="mt-2 space-y-1 text-xs text-white/70">
              {Object.entries((question as any).distractorExplanations).map(
                ([k, v]) => (
                  <li key={k}>
                    <b>{String.fromCharCode(65 + Number(k))}:</b>{" "}
                    {String(v)}
                  </li>
                ),
              )}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function shuffleIdx(n: number) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function moveItem(
  idx: number,
  dir: number,
  setter: React.Dispatch<React.SetStateAction<number[]>>,
) {
  setter((arr) => {
    const next = [...arr];
    const tgt = idx + dir;
    if (tgt < 0 || tgt >= next.length) return next;
    [next[idx], next[tgt]] = [next[tgt], next[idx]];
    return next;
  });
}
