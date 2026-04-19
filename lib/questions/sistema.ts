import type { Question } from "../types";

export const sistema: Question[] = [
  {
    id: "sis-001",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "medio",
    topic: "Principios rectores",
    prompt:
      "¿Cuáles son los principios rectores de la función electoral conforme al artículo 41 constitucional?",
    options: [
      "Legalidad, imparcialidad, objetividad, certeza, máxima publicidad e independencia.",
      "Transparencia, legalidad, eficiencia, equidad y paridad.",
      "Certeza, seguridad, oportunidad y economía.",
      "Autonomía, legalidad, eficacia y justicia electoral.",
    ],
    correctIndex: 0,
    explanation:
      "El art. 41 constitucional establece: certeza, legalidad, independencia, imparcialidad, máxima publicidad y objetividad como principios rectores de la función electoral.",
    trap: "Incluir 'equidad' o 'paridad' como principios rectores (son criterios, no principios del 41).",
  },
  {
    id: "sis-002",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "alto",
    topic: "Estructura del INE",
    prompt:
      "El órgano superior de dirección del INE es:",
    options: [
      "La Junta General Ejecutiva.",
      "El Consejo General.",
      "La Presidencia del Consejo.",
      "La Secretaría Ejecutiva.",
    ],
    correctIndex: 1,
    explanation:
      "El Consejo General es el órgano superior de dirección del INE (art. 41 CPEUM y LGIPE).",
  },
  {
    id: "sis-003",
    area: "sistema_electoral",
    type: "completamiento",
    difficulty: "alto",
    topic: "Fiscalización",
    prompt:
      "La fiscalización de los recursos de partidos políticos y candidatos es competencia del ____ a través de la ____.",
    options: [
      "TEPJF / Sala Superior",
      "INE / Unidad Técnica de Fiscalización",
      "OPLE / Comisión de Fiscalización local",
      "SFP / Auditoría Interna",
    ],
    correctIndex: 1,
    explanation:
      "La reforma de 2014 centralizó la fiscalización en el INE, a cargo de la Unidad Técnica de Fiscalización (UTF), bajo supervisión de la Comisión de Fiscalización del Consejo General.",
    trap: "Pensar que los OPLE fiscalizan localmente; no: la fiscalización es nacional y del INE.",
  },
  {
    id: "sis-004",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "medio",
    topic: "Sujetos obligados",
    prompt:
      "¿Cuál NO es, por regla general, un sujeto obligado directo en materia de fiscalización electoral?",
    options: [
      "Partidos políticos nacionales.",
      "Candidaturas independientes.",
      "Aspirantes a candidatura independiente.",
      "Empresas privadas sin vínculo con campañas.",
    ],
    correctIndex: 3,
    explanation:
      "Los sujetos obligados son partidos, candidatos, precandidatos, aspirantes y coaliciones. Empresas privadas sin vínculo no son sujetos obligados directos (aunque pueden ser responsables solidarios si aportan indebidamente).",
  },
  {
    id: "sis-005",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "alto",
    topic: "Procedimientos sancionadores",
    prompt:
      "El Procedimiento Especial Sancionador (PES) se caracteriza, frente al Ordinario, por:",
    options: [
      "Ser más lento y formal.",
      "Conocer conductas durante procesos electorales y resolverse de forma expedita.",
      "No admitir pruebas.",
      "Ser de competencia exclusiva del TEPJF en todas sus fases.",
    ],
    correctIndex: 1,
    explanation:
      "El PES atiende violaciones durante procesos electorales (propaganda, uso de recursos públicos, calumnia), con plazos cortos. Instruye la Unidad Técnica de lo Contencioso Electoral y resuelve la Sala Regional Especializada.",
    trap: "Confundir sujeto que instruye (UTCE) con el que resuelve (SRE del TEPJF).",
  },
  {
    id: "sis-006",
    area: "sistema_electoral",
    type: "relacion",
    difficulty: "alto",
    topic: "Órganos y funciones",
    prompt: "Relacione órgano con función:",
    left: [
      "Consejo General",
      "Unidad Técnica de Fiscalización",
      "Comisión de Fiscalización",
      "Sala Superior TEPJF",
    ],
    right: [
      "Revisa sustantivamente los informes y propone dictamen",
      "Aprueba dictámenes consolidados y resuelve sanciones",
      "Resuelve impugnaciones contra resoluciones del INE",
      "Supervisa y propone lineamientos de fiscalización",
    ],
    correctMap: [1, 0, 3, 2],
    explanation:
      "CG aprueba; UTF revisa; Comisión supervisa; Sala Superior resuelve impugnaciones.",
  },
  {
    id: "sis-007",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "experto",
    topic: "Financiamiento público",
    prompt:
      "El financiamiento público ordinario de partidos se calcula multiplicando el padrón electoral por:",
    options: [
      "El 50% del valor diario de la UMA.",
      "El 65% del valor diario de la UMA.",
      "El 65% del salario mínimo vigente.",
      "El 100% del valor mensual de la UMA.",
    ],
    correctIndex: 1,
    explanation:
      "Art. 41, Base II, a) CPEUM y art. 51 LGPP: padrón electoral × 65% del valor diario de la UMA = monto anual para actividades ordinarias.",
    trap: "Confundir UMA con salario mínimo (desde 2016 se desvinculó).",
  },
  {
    id: "sis-008",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "alto",
    topic: "Rendición de cuentas",
    prompt:
      "Los partidos políticos deben presentar informes:",
    options: [
      "Sólo anuales.",
      "Trimestrales, anuales, de precampaña y de campaña.",
      "Únicamente de campaña.",
      "Sólo cuando la autoridad se los requiera.",
    ],
    correctIndex: 1,
    explanation:
      "Regla general (LGPP, Reglamento de Fiscalización): informes trimestrales de avance, anual, de precampaña y de campaña.",
  },
  {
    id: "sis-009",
    area: "sistema_electoral",
    type: "ordenamiento",
    difficulty: "alto",
    topic: "Flujo de fiscalización",
    prompt:
      "Ordene las etapas del procedimiento de fiscalización de un informe de campaña:",
    items: [
      "Aprobación del dictamen consolidado y resolución por el Consejo General.",
      "Presentación del informe por el sujeto obligado.",
      "Oficio de errores y omisiones / garantía de audiencia.",
      "Revisión por la Unidad Técnica de Fiscalización.",
      "Respuesta del sujeto obligado y valoración.",
    ],
    correctOrder: [1, 3, 2, 4, 0],
    explanation:
      "Presentación → revisión UTF → oficio de errores y omisiones → respuesta/valoración → dictamen y resolución CG.",
  },
  {
    id: "sis-010",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "experto",
    topic: "Sanciones",
    prompt:
      "La sanción máxima a un partido por rebasar el tope de gastos de campaña puede incluir:",
    options: [
      "Sólo amonestación pública.",
      "Multa equivalente al monto del rebase más sanción proporcional, pudiendo llegar a pérdida del registro si se acredita determinancia.",
      "Cancelación automática de la candidatura.",
      "Destitución del dirigente partidista.",
    ],
    correctIndex: 1,
    explanation:
      "El rebase puede generar multa y, si el rebase es determinante para el resultado, nulidad de la elección; reincidencia y gravedad pueden llevar a la pérdida de registro.",
    trap: "Pensar en 'cancelación automática'; requiere acreditación de determinancia y debido proceso.",
  },
  {
    id: "sis-011",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "medio",
    topic: "Paridad de género",
    prompt:
      "La paridad en candidaturas a cargos de elección popular federal es:",
    options: [
      "Opcional, como medida afirmativa.",
      "Obligatoria horizontal y verticalmente.",
      "Exigible sólo en el Senado.",
      "Aplicable únicamente al ámbito estatal.",
    ],
    correctIndex: 1,
    explanation:
      "Reforma 2019 'Paridad en todo': obligatoria en todos los ámbitos y de forma horizontal y vertical.",
  },
  {
    id: "sis-012",
    area: "sistema_electoral",
    type: "relacion",
    difficulty: "alto",
    topic: "Marcos normativos",
    prompt: "Relacione ley con materia principal:",
    left: ["LGIPE", "LGPP", "LGSMIME", "LGMDE"],
    right: [
      "Medios de impugnación",
      "Delitos electorales",
      "Instituciones y procedimientos electorales",
      "Partidos políticos",
    ],
    correctMap: [2, 3, 0, 1],
    explanation:
      "LGIPE: instituciones; LGPP: partidos; LGSMIME: medios de impugnación; LGMDE: delitos electorales.",
  },
  {
    id: "sis-013",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "experto",
    topic: "Nulidad de elección",
    prompt:
      "Conforme al artículo 41 base VI constitucional, son causales de nulidad de una elección, entre otras:",
    options: [
      "Exceder el tope de gastos de campaña en un 5% o más, cuando sea determinante.",
      "La compra o adquisición de cobertura informativa, cuando sea determinante.",
      "Recibir o utilizar recursos de procedencia ilícita, cuando sea determinante.",
      "Todas las anteriores.",
    ],
    correctIndex: 3,
    explanation:
      "El art. 41 base VI prevé las tres causales, todas condicionadas al criterio de 'determinancia' y prueba plena.",
  },
  {
    id: "sis-014",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "medio",
    topic: "OPLE",
    prompt:
      "Los Organismos Públicos Locales Electorales (OPLE):",
    options: [
      "Sustituyen al INE en su entidad.",
      "Organizan elecciones locales bajo coordinación y atracción del INE cuando proceda.",
      "Son dependencias del Poder Ejecutivo estatal.",
      "Carecen de autonomía.",
    ],
    correctIndex: 1,
    explanation:
      "Los OPLE organizan elecciones locales; el INE puede atraer, asumir o delegar funciones. Son autónomos en su ámbito.",
  },
  {
    id: "sis-015",
    area: "sistema_electoral",
    type: "directo",
    difficulty: "alto",
    topic: "Proceso electoral",
    prompt:
      "Las etapas del proceso electoral federal, en orden, son:",
    options: [
      "Preparación, jornada, resultados y declaración de validez, dictamen y declaración de presidente electo.",
      "Preparación, campañas, jornada, resultados.",
      "Precampaña, campaña, jornada, cómputos.",
      "Convocatoria, inscripción, elección, calificación.",
    ],
    correctIndex: 0,
    explanation:
      "Art. 225 LGIPE: (1) Preparación de la elección; (2) Jornada electoral; (3) Resultados y declaraciones de validez; (4) Dictamen y declaraciones de validez de la elección y de Presidente electo.",
  },
];
