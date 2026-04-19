"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/entrenamiento", label: "Entrenamiento" },
  { href: "/simulacro", label: "Simulacro 170" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/plan", label: "Plan" },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b0d12]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-ine-500 text-sm font-black text-white">
            SP
          </span>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-wide text-white">
              SPEN 2026
            </div>
            <div className="text-[11px] uppercase tracking-widest text-white/50">
              Simulador INE
            </div>
          </div>
        </Link>
        <nav className="hidden gap-1 md:flex">
          {LINKS.map((l) => {
            const active = path === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-md px-3 py-1.5 text-sm transition ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
