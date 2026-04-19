import type { Question } from "../types";

export const tecnicos: Question[] = [
  {
    id: "tec-001",
    area: "tecnicos",
    type: "directo",
    difficulty: "alto",
    topic: "Fiscalización · dictamen consolidado",
    prompt:
      "El dictamen consolidado en materia de fiscalización tiene como propósito principal:",
    options: [
      "Emitir recomendaciones no vinculantes a los partidos.",
      "Integrar el resultado de la revisión de los informes y servir de base para la resolución sancionadora.",
      "Reemplazar el informe del sujeto obligado.",
      "Sustituir la contabilidad del partido.",
    ],
    correctIndex: 1,
    explanation:
      "El dictamen es el instrumento técnico que sintetiza la revisión y funda la resolución del Consejo General.",
  },
  {
    id: "tec-002",
    area: "tecnicos",
    type: "directo",
    difficulty: "experto",
    topic: "Fiscalización · prorrateo",
    prompt:
      "El prorrateo de gasto de campaña procede cuando:",
    options: [
      "Un gasto beneficia a un solo candidato y puede imputársele directamente.",
      "Un gasto beneficia a dos o más campañas y debe distribuirse conforme a reglas del Reglamento de Fiscalización.",
      "El partido decide unilateralmente cómo distribuir.",
      "Se trata de gastos de operación ordinaria exclusivamente.",
    ],
    correctIndex: 1,
    explanation:
      "El prorrateo atribuye proporcionalmente el gasto cuando beneficia a más de una campaña, según criterios del Reglamento de Fiscalización.",
    trap: "Confundir prorrateo con imputación directa.",
  },
  {
    id: "tec-003",
    area: "tecnicos",
    type: "directo",
    difficulty: "alto",
    topic: "Procedimientos sancionadores",
    prompt:
      "En el Procedimiento Sancionador Ordinario, la autoridad que resuelve es:",
    options: [
      "La Sala Regional Especializada.",
      "El Consejo General del INE.",
      "La Unidad Técnica de lo Contencioso Electoral.",
      "La Comisión de Quejas y Denuncias.",
    ],
    correctIndex: 1,
    explanation:
      "El PSO lo instruye la UTCE y resuelve el Consejo General del INE; el PES, en cambio, lo resuelve la SRE del TEPJF.",
    trap: "Confundir PSO con PES.",
  },
  {
    id: "tec-004",
    area: "tecnicos",
    type: "completamiento",
    difficulty: "alto",
    topic: "Sujetos obligados",
    prompt:
      "Los partidos políticos tienen el carácter de ____ en materia de transparencia y también son ____ en materia de fiscalización.",
    options: [
      "sujetos obligados / sujetos obligados",
      "entes privados / auditados",
      "organismos autónomos / regulados",
      "asociaciones civiles / contribuyentes",
    ],
    correctIndex: 0,
    explanation:
      "Son sujetos obligados tanto en la LGTAIP (transparencia) como en LGIPE/LGPP (fiscalización).",
  },
  {
    id: "tec-005",
    area: "tecnicos",
    type: "directo",
    difficulty: "experto",
    topic: "Rendición de cuentas",
    prompt:
      "El Sistema Integral de Fiscalización (SIF) es:",
    options: [
      "Una plataforma voluntaria para partidos.",
      "El sistema obligatorio donde los sujetos obligados registran operaciones en tiempo real.",
      "Un portal de transparencia para ciudadanos.",
      "Una base de datos histórica sin efectos vinculantes.",
    ],
    correctIndex: 1,
    explanation:
      "El SIF es obligatorio y opera en línea/tiempo real; su omisión o registro indebido acarrea sanción.",
  },
  {
    id: "tec-006",
    area: "tecnicos",
    type: "relacion",
    difficulty: "alto",
    topic: "Tipologías de sanción",
    prompt: "Relacione el tipo de sanción con su naturaleza:",
    left: [
      "Amonestación pública",
      "Multa",
      "Reducción de ministraciones",
      "Pérdida del registro",
    ],
    right: [
      "Sanción económica directa",
      "Sanción moral/pública",
      "Sanción máxima para partidos",
      "Sanción económica por vía de financiamiento",
    ],
    correctMap: [1, 0, 3, 2],
    explanation:
      "Amonestación = moral; multa = económica directa; reducción = vía financiamiento; pérdida de registro = máxima.",
  },
  {
    id: "tec-007",
    area: "tecnicos",
    type: "directo",
    difficulty: "alto",
    topic: "Debido proceso",
    prompt:
      "La garantía de audiencia en el procedimiento sancionador electoral se materializa principalmente mediante:",
    options: [
      "La publicación del acuerdo en el DOF.",
      "El oficio de errores y omisiones y la respuesta correspondiente.",
      "La notificación por estrados electrónicos únicamente.",
      "La comparecencia voluntaria sin previo emplazamiento.",
    ],
    correctIndex: 1,
    explanation:
      "El oficio de errores y omisiones abre la oportunidad al sujeto obligado de aclarar y aportar elementos antes del dictamen.",
  },
  {
    id: "tec-008",
    area: "tecnicos",
    type: "ordenamiento",
    difficulty: "experto",
    topic: "PES",
    prompt: "Ordene las etapas del Procedimiento Especial Sancionador:",
    items: [
      "Resolución por la Sala Regional Especializada.",
      "Presentación de la denuncia.",
      "Admisión y medidas cautelares, en su caso.",
      "Sustanciación por la UTCE y audiencia de pruebas y alegatos.",
      "Remisión del expediente al TEPJF.",
    ],
    correctOrder: [1, 2, 3, 4, 0],
    explanation:
      "Denuncia → admisión/medidas cautelares → sustanciación UTCE y audiencia → remisión al TEPJF → resolución SRE.",
  },
  {
    id: "tec-009",
    area: "tecnicos",
    type: "directo",
    difficulty: "experto",
    topic: "Aportaciones prohibidas",
    prompt:
      "Son aportaciones PROHIBIDAS a partidos, entre otras:",
    options: [
      "Las de simpatizantes personas físicas dentro del tope.",
      "Las de personas morales, entes públicos y extranjeros.",
      "Las autoaportaciones del candidato registrado.",
      "Las de militantes vía cuotas.",
    ],
    correctIndex: 1,
    explanation:
      "LGPP prohíbe aportaciones de personas morales, entes públicos, extranjeros, organizaciones religiosas, entre otros.",
    trap: "Pensar que todas las autoaportaciones están prohibidas; las del propio candidato sí se permiten dentro del tope.",
  },
  {
    id: "tec-010",
    area: "tecnicos",
    type: "directo",
    difficulty: "alto",
    topic: "Tope de gastos",
    prompt:
      "El tope de gastos de campaña se determina por:",
    options: [
      "El propio partido en convención.",
      "El Consejo General del INE mediante acuerdo, con base en criterios legales.",
      "El TEPJF por sentencia.",
      "El Poder Ejecutivo federal.",
    ],
    correctIndex: 1,
    explanation:
      "El Consejo General aprueba los topes mediante acuerdo, conforme a reglas de la LGIPE y metodología técnica.",
  },
  {
    id: "tec-011",
    area: "tecnicos",
    type: "relacion",
    difficulty: "experto",
    topic: "Temporalidad fiscal",
    prompt:
      "Relacione el tipo de informe con la temporalidad principal de presentación:",
    left: [
      "Informe anual",
      "Informe de precampaña",
      "Informe de campaña",
      "Informe trimestral",
    ],
    right: [
      "Durante el año no electoral, cada tres meses",
      "Tras concluir el año calendario",
      "Tras concluir el periodo de precampaña",
      "Tras concluir el periodo de campaña",
    ],
    correctMap: [1, 2, 3, 0],
    explanation:
      "Anual: al cierre del ejercicio; precampaña: al término de precampañas; campaña: al término; trimestrales: periódicos en año no electoral.",
  },
  {
    id: "tec-012",
    area: "tecnicos",
    type: "directo",
    difficulty: "experto",
    topic: "Responsabilidad solidaria",
    prompt:
      "Un proveedor que emite factura por servicios no prestados a una campaña puede ser:",
    options: [
      "Exento de responsabilidad si el partido pagó.",
      "Responsable solidario y sujeto a sanción administrativa y penal electoral.",
      "Sancionado sólo fiscalmente por el SAT.",
      "Amonestado únicamente.",
    ],
    correctIndex: 1,
    explanation:
      "Puede configurarse aportación en especie simulada y delito electoral; existe responsabilidad solidaria del tercero y del partido.",
  },
  {
    id: "tec-013",
    area: "tecnicos",
    type: "directo",
    difficulty: "alto",
    topic: "Rendición de cuentas",
    prompt:
      "La 'rendición de cuentas' en sentido amplio implica:",
    options: [
      "Sólo entregar información a la ciudadanía.",
      "Informar, justificar y en su caso someterse a sanción por el ejercicio del poder/recursos.",
      "Publicar en el portal institucional.",
      "Permitir auditorías externas voluntarias.",
    ],
    correctIndex: 1,
    explanation:
      "Rendición de cuentas = information, answerability, enforcement (Schedler): informar, justificar y enfrentar consecuencias.",
    trap: "Reducirla a transparencia pasiva.",
  },
  {
    id: "tec-014",
    area: "tecnicos",
    type: "directo",
    difficulty: "experto",
    topic: "Determinancia",
    prompt:
      "En materia de rebase de tope, la 'determinancia' se entiende como:",
    options: [
      "La mera acreditación del rebase.",
      "Que el rebase haya sido de tal magnitud o efecto que pudo haber alterado el resultado.",
      "La suma del financiamiento público y privado.",
      "La existencia de dolo en el partido.",
    ],
    correctIndex: 1,
    explanation:
      "La determinancia, cuantitativa y/o cualitativa, exige que la irregularidad pudiera haber definido el resultado.",
  },
  {
    id: "tec-015",
    area: "tecnicos",
    type: "ordenamiento",
    difficulty: "alto",
    topic: "Atención de queja",
    prompt: "Ordene el flujo de una queja en fiscalización:",
    items: [
      "Resolución del Consejo General.",
      "Presentación de la queja por el quejoso.",
      "Admisión y registro por la UTF.",
      "Emplazamiento al denunciado y garantía de audiencia.",
      "Desahogo probatorio e informe circunstanciado.",
    ],
    correctOrder: [1, 2, 3, 4, 0],
    explanation:
      "Queja → admisión → emplazamiento → pruebas/informe → resolución CG.",
  },
  {
    id: "tec-016",
    area: "tecnicos",
    type: "directo",
    difficulty: "experto",
    topic: "Caso aplicado",
    prompt:
      "Un partido reporta ingresos de aportaciones de militantes por $6,000,000 y se detectan $350,000 cuya trazabilidad bancaria falla. En la lógica del Reglamento, procede:",
    options: [
      "Tener por no reportado el total y sancionar por el total.",
      "Observar los $350,000, dar garantía de audiencia y, de no acreditarse, sancionar por esa cuantía con las agravantes/atenuantes aplicables.",
      "Ignorar el monto si el partido presenta disculpa por escrito.",
      "Remitir automáticamente a la FGR sin procedimiento administrativo.",
    ],
    correctIndex: 1,
    explanation:
      "Se observa el monto específico, se garantiza audiencia y, de no subsanarse, se individualiza la sanción. La remisión penal procede sólo si hay elementos delictivos configurados.",
    trap: "Extender la sanción a la totalidad o saltarse la garantía de audiencia.",
  },
];
