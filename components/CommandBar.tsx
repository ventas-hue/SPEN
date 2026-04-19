"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  onCommand: (cmd: string) => void;
};

const HINTS = [
  "nivel básico",
  "nivel medio",
  "nivel alto",
  "nivel experto",
  "modo bestia",
  "modo leyenda",
  "auto",
  "reset",
];

export function CommandBar({ onCommand }: Props) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-30 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 shadow-lg backdrop-blur hover:bg-white/20"
        title="Comando (⌘K)"
      >
        ⌘K comandos
      </button>
      {open && (
        <div
          className="fixed inset-0 z-40 flex items-start justify-center bg-black/60 p-6 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-white/10 bg-[#10131a] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={ref}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && value.trim()) {
                  onCommand(value.trim().toLowerCase());
                  setValue("");
                  setOpen(false);
                }
              }}
              placeholder="Escribe: 'nivel alto', 'modo bestia', 'reset'..."
              className="w-full rounded-md border border-white/10 bg-black/40 px-3 py-2 text-white outline-none focus:border-accent-400"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {HINTS.map((h) => (
                <button
                  key={h}
                  onClick={() => {
                    onCommand(h);
                    setOpen(false);
                  }}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-white/70 hover:bg-white/10"
                >
                  {h}
                </button>
              ))}
            </div>
            <div className="mt-2 text-[11px] text-white/40">
              Ningún comando se anuncia al usuario. Los cambios se aplican en silencio.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
