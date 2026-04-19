"use client";

import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { CommandBar } from "../../components/CommandBar";
import { loadState, resetState, saveState } from "../../lib/storage";
import { planRecommendations, resolveTargetDifficulty } from "../../lib/adaptive";
import { applyCommand } from "../../lib/commands";
import type { UserState } from "../../lib/types";

export default function PlanPage() {
  const [state, setState] = useState<UserState | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const recs = planRecommendations(state);
  const target = resolveTargetDifficulty(state);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-accent-400">
            Plan automático de mejora
          </div>
          <h1 className="text-2xl font-black text-white">
            Recomendaciones tácticas priorizadas
          </h1>
          <p className="mt-1 text-sm text-white/60">
            Ajustado a tu desempeño. Nivel interno objetivo: {target}.
          </p>
        </div>

        <ul className="space-y-3">
          {recs.map((r, i) => (
            <li key={i} className="card flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ine-500 font-black text-white">
                {i + 1}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">{r.title}</h3>
                  <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] uppercase tracking-widest text-white/60">
                    prioridad {r.priority}
                  </span>
                </div>
                <p className="mt-1 text-sm text-white/70">{r.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <section className="card">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
            Técnicas activadas en tu entrenamiento
          </h3>
          <ul className="grid gap-2 md:grid-cols-2 text-sm text-white/80">
            <li>· Active Recall en cada reactivo.</li>
            <li>· Spaced Repetition en ítems fallados.</li>
            <li>· Interleaving: mezcla de áreas sin bloques temáticos.</li>
            <li>· Deliberate Practice en tu error dominante.</li>
            <li>· Testing Effect sostenido.</li>
            <li>· Metacognición via dashboard y feedback estratégico.</li>
          </ul>
        </section>

        <section className="card">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
            Foco técnico crítico
          </h3>
          <div className="grid gap-2 text-sm text-white/80 md:grid-cols-2">
            <div>· Fiscalización (UTF, SIF, dictamen consolidado).</div>
            <div>· Procedimientos sancionadores (PSO, PES).</div>
            <div>· Sujetos obligados y responsabilidad solidaria.</div>
            <div>· Rendición de cuentas (informes y determinancia).</div>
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
