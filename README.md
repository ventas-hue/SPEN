# SPEN 2026 · Simulador Profesional INE

Plataforma autónoma de entrenamiento de alto rendimiento para el **Examen de Conocimientos del Concurso Público SPEN 2026 del INE** (Subdirección de Resoluciones y Normatividad).

No es un asistente: es un sistema completo de entrenamiento, simulación, análisis adaptativo y optimización del desempeño.

## Estructura del examen simulado

- **170 reactivos · 5 horas**
- Lenguaje y comunicación — 60
- Matemáticas — 30
- Sistema político electoral — 40
- Conocimientos técnicos — 40

Tipos de reactivos incluidos: cuestionamiento directo, completamiento, ordenamiento, relación de elementos.

## Funcionalidad clave

- **Bloques adaptativos** de 5 reactivos (`/entrenamiento`) con detección oculta de precisión, velocidad y tipo de error.
- **Simulacro completo** (`/simulacro`) con cronómetro de 5 horas y sin revelar respuestas hasta el final.
- **Dashboard profesional** (`/dashboard`) con rendimiento por área, dificultad, error dominante y probabilidad de aprobación.
- **Plan automático** (`/plan`) con recomendaciones tácticas priorizadas.
- **Comandos ocultos** (⌘K / Ctrl+K): `nivel básico`, `nivel medio`, `nivel alto`, `nivel experto`, `modo bestia`, `modo leyenda`, `auto`, `reset`.
- Técnicas aplicadas: Active Recall, Spaced Repetition, Testing Effect, Interleaving, Deliberate Practice, Metacognición.

## Stack

- Next.js 14 · App Router · TypeScript
- Tailwind CSS
- Persistencia local (localStorage) — sin backend

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Deployment en Vercel

1. Push del branch al repo en GitHub.
2. En [vercel.com](https://vercel.com) → **New Project** → importar `ventas-hue/spen`.
3. Framework preset: **Next.js** (detectado automáticamente).
4. Sin variables de entorno necesarias.
5. Deploy.

Cada push al branch desplegará automáticamente.
