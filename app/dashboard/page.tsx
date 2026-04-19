"use client";

import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { CommandBar } from "../../components/CommandBar";
import { loadState, resetState, saveState } from "../../lib/storage";
import {
  approvalProbability,
  avgTimeMs,
  dominantErrorType,
  labelArea,
  labelError,
  precision,
  precisionByArea,
  resolveTargetDifficulty,
} from "../../lib/adaptive";
import { applyCommand } from "../../lib/commands";
import type { UserState } from "../../lib/types";

export default function DashboardPage() {
  const [state, setState] = useState<UserState | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const acc = precision(state.attempts);
  const avg = avgTimeMs(state.attempts);
  const perf = precisionByArea(state.attempts);
  const errType = dominantErrorType(state.attempts);
  const prob = approvalProbability(state);
  const target = resolveTargetDifficulty(state);

  const byDifficulty = {
    basico: 0,
    medio: 0,
    alto: 0,
    experto: 0,
  } as Record<string, number>;
  for (const a of state.attempts) byDifficulty[a.difficulty]++;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <header className="flex items-end justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-accent-400">
              Dashboard profesional
            </div>
            <h1 className="text-2xl font-black text-white">
              Indicadores de desempeño
            </h1>
          </div>
          <div className="text-xs text-white/50">
            Nivel interno: {target} · Modo: {state.mode}
          </div>
        </header>

        <section className="grid gap-3 md:grid-cols-4">
          <Stat label="Reactivos" value={String(state.attempts.length)} />
          <Stat label="Precisión" value={`${Math.round(acc * 100)}%`} />
          <Stat
            label="Tiempo medio"
            value={avg ? `${(avg / 1000).toFixed(1)} s` : "—"}
          />
          <Stat
            label="Probabilidad aprobación"
            value={`${Math.round(prob * 100)}%`}
            accent
          />
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="card">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
              Rendimiento por área
            </h3>
            <div className="space-y-3">
              {(Object.keys(perf) as (keyof typeof perf)[]).map((a) => {
                const r = perf[a];
                return (
                  <div key={a}>
                    <div className="mb-1 flex justify-between text-xs text-white/60">
                      <span>{labelArea(a)}</span>
                      <span>
                        {r.total ? `${r.correct}/${r.total}` : "—"}
                        {r.total ? ` · ${Math.round(r.acc * 100)}%` : ""}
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
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
              Distribución por dificultad
            </h3>
            <div className="space-y-3">
              {Object.entries(byDifficulty).map(([k, v]) => {
                const total = state.attempts.length || 1;
                const pct = (v / total) * 100;
                return (
                  <div key={k}>
                    <div className="mb-1 flex justify-between text-xs text-white/60">
                      <span className="capitalize">{k}</span>
                      <span>
                        {v} · {pct.toFixed(0)}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-ine-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 border-t border-white/5 pt-4 text-sm">
              <div className="text-xs uppercase tracking-widest text-white/50">
                Error dominante
              </div>
              <div className="mt-1 font-bold text-white">
                {errType ? labelError(errType) : "Sin suficiente muestra"}
              </div>
            </div>
          </div>
        </section>

        <section className="card">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
            Últimos 20 reactivos
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-white/50">
                <tr>
                  <th className="py-2">#</th>
                  <th>Área</th>
                  <th>Tipo</th>
                  <th>Dif.</th>
                  <th>Resultado</th>
                  <th>Tiempo</th>
                </tr>
              </thead>
              <tbody>
                {state.attempts
                  .slice(-20)
                  .reverse()
                  .map((a, i) => (
                    <tr
                      key={i}
                      className="border-t border-white/5 text-white/80"
                    >
                      <td className="py-2 font-mono text-white/40">
                        {state.attempts.length - i}
                      </td>
                      <td>{labelArea(a.area)}</td>
                      <td className="capitalize">{a.type}</td>
                      <td className="capitalize">{a.difficulty}</td>
                      <td
                        className={
                          a.correct ? "text-emerald-400" : "text-rose-400"
                        }
                      >
                        {a.correct ? "✓" : "✗"}
                      </td>
                      <td className="font-mono text-white/60">
                        {(a.timeMs / 1000).toFixed(1)}s
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <CommandBar
        onCommand={(cmd) => {
          if (cmd === "reset") {
            setState(resetState());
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
      className={`rounded-lg border p-4 ${
        accent
          ? "border-accent-400/40 bg-accent-400/5"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <div className="text-[11px] uppercase tracking-widest text-white/50">
        {label}
      </div>
      <div className="mt-1 text-2xl font-black text-white">{value}</div>
    </div>
  );
}
