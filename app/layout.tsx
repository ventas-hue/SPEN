import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPEN 2026 · Simulador Profesional INE",
  description:
    "Plataforma autónoma de alto rendimiento para el Examen de Conocimientos del Concurso Público SPEN 2026 del INE.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        <div className="min-h-screen bg-gradient-to-b from-[#0b0d12] via-[#0e1118] to-[#0b0d12]">
          {children}
        </div>
      </body>
    </html>
  );
}
