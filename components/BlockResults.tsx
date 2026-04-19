"use client";

import type { AttemptRecord, UserState } from "../lib/types";
import {
  approvalProbability,
  avgTimeMs,
  dominantErrorType,
  labelArea,
  labelError,
  precision,
  precisionByArea,
} from "../lib/adaptive";

type Props = {
  state: UserState;
  blockAttempts: AttemptRecord[];
  onContinue: () => void;
};

export function BlockResults({ state, blockAttempts, onContinue }: Props) {
  const acc = precision(blockAttempts);
  const perArea = precisionByArea(blockAttempts);
  const avg = avgTimeMs(blockAttempts);
  const err = dominantErrorType(blockAttempts);
  const prob = approvalProbability(state);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-4">
        <Stat label="Aciertos del bloque" value={`${Math.round(acc * 100)}%`} />
        <Stat label="Tiempo medio" value={`${(avg / 1000).toFixed(1)} s`} />
        <Stat
          label="Error dominante"
          value={err ? labelError(err) : "—"}
        />
        <Stat
          label="Probabilidad de aprobación"
          value={`${Math.round(prob * 100)}%`}
          accent
        />
      </div>

      <div className="card">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
          Rendimiento por área (bloque)
        </h3>
        <div className="grid gap-2 md:grid-cols-2">
          {(Object.keys(perArea) as (keyof typeof perArea)[]).map((a) => {
            const r = perArea[a];
            if (r.total === 0) return null;
            return (
              <div key={a} className="rounded-md bg-white/[0.03] p-3">
                <div className="mb-1 flex justify-between text-xs text-white/60">
                  <span>{labelArea(a)}</span>
                  <span>
                    {r.correct}/{r.total} · {Math.round(r.acc * 100)}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-accent-500"
                    style={{ width: `${r.acc * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-white/60">
          El sistema ya ajustó internamente dificultad, tipo de distractor y
          complejidad para tu siguiente bloque.
        </div>
        <button onClick={onContinue} className="btn-primary">
          Continuar
        </button>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border ${
        accent
          ? "border-accent-400/40 bg-accent-400/5"
          : "border-white/10 bg-white/[0.02]"
      } p-4`}
    >
      <div className="text-[11px] uppercase tracking-widest text-white/50">
        {label}
      </div>
      <div className="mt-1 text-2xl font-bold text-white">{value}</div>
    </div>
  );
}
