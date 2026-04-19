"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { CommandBar } from "../components/CommandBar";
import { loadState, resetState, saveState } from "../lib/storage";
import {
  approvalProbability,
  avgTimeMs,
  precision,
  precisionByArea,
  labelArea,
} from "../lib/adaptive";
import { applyCommand } from "../lib/commands";
import type { UserState } from "../lib/types";

export default function Home() {
  const [state, setState] = useState<UserState | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const acc = precision(state.attempts);
  const prob = approvalProbability(state);
  const avg = avgTimeMs(state.attempts);
  const perf = precisionByArea(state.attempts);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <section className="grid gap-6 md:grid-cols-[2fr,1fr]">
          <div className="card">
            <div className="mb-2 text-[11px] uppercase tracking-widest text-accent-400">
              Concurso Público SPEN 2026 · INE
            </div>
            <h1 className="mb-2 text-3xl font-black leading-tight text-white">
              Plataforma autónoma de entrenamiento de alto rendimiento
            </h1>
            <p className="max-w-2xl text-white/70">
              Simula el examen real (170 reactivos · 5 horas) con mezcla de
              áreas, adaptación dinámica de dificultad, análisis de errores y
              entrenamiento estratégico sin interrupciones.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/entrenamiento" className="btn-primary">
                Iniciar bloque (5 reactivos)
              </Link>
              <Link href="/simulacro" className="btn-secondary">
                Simulacro completo 170
              </Link>
              <Link href="/dashboard" className="btn-ghost">
                Ver dashboard
              </Link>
            </div>
          </div>

          <div className="card">
            <div className="mb-3 text-[11px] uppercase tracking-widest text-white/50">
              Estado actual
            </div>
            <div className="space-y-3">
              <Row label="Reactivos respondidos" value={String(state.attempts.length)} />
              <Row label="Precisión global" value={`${Math.round(acc * 100)}%`} />
              <Row label="Tiempo medio" value={avg ? `${(avg / 1000).toFixed(1)} s` : "—"} />
              <Row label="Racha correcta" value={String(state.streakCorrect)} />
              <Row
                label="Probabilidad estimada"
                value={`${Math.round(prob * 100)}%`}
                accent
              />
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/70">
            Distribución y estructura real
          </h2>
          <div className="grid gap-3 md:grid-cols-4">
            <Pill label="Lenguaje y comunicación" value={60} />
            <Pill label="Matemáticas" value={30} />
            <Pill label="Sistema político electoral" value={40} />
            <Pill label="Conocimientos técnicos" value={40} />
          </div>
        </section>

        <section className="card">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/70">
            Rendimiento por área
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {(Object.keys(perf) as (keyof typeof perf)[]).map((a) => {
              const r = perf[a];
              return (
                <div key={a} className="rounded-md bg-white/[0.03] p-3">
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
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <Feature
            title="Adaptación invisible"
            body="Detecta precisión, velocidad y tipo de error; ajusta dificultad sin anunciarlo."
          />
          <Feature
            title="Casos reales del INE"
            body="Fiscalización, procedimientos sancionadores, sujetos obligados y rendición de cuentas."
          />
          <Feature
            title="Modos automáticos"
            body="Entrenamiento, simulación, bestia y leyenda se activan según tu rendimiento."
          />
        </section>
      </main>
      <CommandBar
        onCommand={(cmd) => {
          const next = applyCommand(state, cmd);
          if (cmd === "reset") {
            setState(resetState());
            return;
          }
          saveState(next);
          setState(next);
        }}
      />
    </>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs uppercase tracking-widest text-white/50">
        {label}
      </span>
      <span
        className={`font-bold ${
          accent ? "text-accent-400" : "text-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function Pill({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
      <div className="text-[11px] uppercase tracking-widest text-white/50">
        {label}
      </div>
      <div className="mt-1 text-2xl font-black text-white">{value}</div>
    </div>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="card">
      <h3 className="mb-1 text-base font-bold text-white">{title}</h3>
      <p className="text-sm text-white/70">{body}</p>
    </div>
  );
}
