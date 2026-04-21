import type { Question } from "../types";

export const lenguaje: Question[] = [
  {
    id: "len-001",
    area: "lenguaje",
    type: "directo",
    difficulty: "medio",
    topic: "Comprensión lectora",
    prompt:
      "En el texto: 'El Instituto Nacional Electoral, en ejercicio de su autonomía constitucional, emitió lineamientos vinculantes para los sujetos obligados en materia de fiscalización, cuya observancia no admite excepción alguna.' ¿Cuál es la idea principal?",
    options: [
      "Los lineamientos del INE son orientativos para los partidos políticos.",
      "El INE, con base en su autonomía, emitió lineamientos de observancia obligatoria en fiscalización.",
      "La fiscalización es competencia exclusiva de los tribunales electorales.",
      "Los sujetos obligados pueden solicitar excepciones a los lineamientos.",
    ],
    correctIndex: 1,
    explanation:
      "La oración central afirma que el INE emitió lineamientos vinculantes cuya observancia no admite excepción, apoyándose en su autonomía constitucional.",
    distractorExplanations: {
      "0": "Contradice 'vinculantes' y 'no admite excepción'.",
      "2": "La fiscalización es competencia del INE, no de tribunales.",
      "3": "Contradice expresamente 'no admite excepción alguna'.",
    },
    trap: "Confundir 'orientativo' con 'vinculante'.",
    tags: ["idea principal", "fiscalización"],
  },
  {
    id: "len-002",
    area: "lenguaje",
    type: "completamiento",
    difficulty: "medio",
    topic: "Léxico institucional",
    prompt:
      "Complete: 'El principio de ____ exige que toda actuación de la autoridad electoral se funde en disposiciones expresas, evitando la arbitrariedad.'",
    options: ["certeza", "legalidad", "imparcialidad", "máxima publicidad"],
    correctIndex: 1,
    explanation:
      "El principio de legalidad impone que los actos de autoridad se funden en normas expresas. Certeza refiere a seguridad del resultado; imparcialidad a neutralidad; máxima publicidad al acceso a la información.",
    distractorExplanations: {
      "0": "Certeza garantiza previsibilidad del resultado electoral.",
      "2": "Imparcialidad obliga a actuar sin favoritismos.",
      "3": "Máxima publicidad se refiere a transparencia.",
    },
    trap: "Los principios suelen confundirse; fijar cada uno en su núcleo conceptual.",
  },
  {
    id: "len-003",
    area: "lenguaje",
    type: "directo",
    difficulty: "alto",
    topic: "Inferencia",
    prompt:
      "'Aunque el dictamen consolidado identificó irregularidades formales, la Sala Superior determinó que no existían elementos para imponer la sanción máxima.' Se infiere que:",
    options: [
      "Hubo irregularidades sustantivas graves.",
      "La sanción aplicada, si existió, fue menor a la máxima.",
      "El dictamen fue revocado íntegramente.",
      "No hubo irregularidad alguna.",
    ],
    correctIndex: 1,
    explanation:
      "La concesiva ('Aunque...') junto con 'no existían elementos para la sanción máxima' implica que la sanción, de existir, fue menor, no que desapareciera la irregularidad.",
    distractorExplanations: {
      "0": "El texto dice 'formales', no sustantivas.",
      "2": "No se afirma revocación íntegra.",
      "3": "Sí hubo irregularidades formales.",
    },
    trap: "Saltar de 'no máxima' a 'ninguna'.",
  },
  {
    id: "len-004",
    area: "lenguaje",
    type: "ordenamiento",
    difficulty: "alto",
    topic: "Estructura argumentativa",
    prompt:
      "Ordene los pasos lógicos de un razonamiento jurídico sobre sanción electoral:",
    items: [
      "Determinación de la sanción proporcional.",
      "Identificación de la conducta infractora.",
      "Acreditación de elementos constitutivos.",
      "Valoración de agravantes y atenuantes.",
      "Individualización del sujeto responsable.",
    ],
    correctOrder: [1, 2, 4, 3, 0],
    explanation:
      "Primero se identifica la conducta, luego se acreditan sus elementos, se individualiza al responsable, se valoran atenuantes/agravantes y, por último, se determina la sanción proporcional.",
    trap: "Confundir individualización (sujeto) con determinación (sanción).",
  },
  {
    id: "len-005",
    area: "lenguaje",
    type: "relacion",
    difficulty: "medio",
    topic: "Conectores lógicos",
    prompt: "Relacione cada conector con su función discursiva:",
    left: ["No obstante", "Por consiguiente", "En efecto", "Siempre que"],
    right: ["Condición", "Consecuencia", "Concesión/contraste", "Confirmación"],
    correctMap: [2, 1, 3, 0],
    explanation:
      "'No obstante' introduce contraste; 'por consiguiente' deriva consecuencia; 'en efecto' confirma; 'siempre que' establece condición.",
  },
  {
    id: "len-006",
    area: "lenguaje",
    type: "directo",
    difficulty: "alto",
    topic: "Cohesión y referencia",
    prompt:
      "'La Unidad Técnica de Fiscalización remitió el proyecto al Consejo General. Este lo aprobó por mayoría.' El pronombre 'Este' se refiere a:",
    options: [
      "La Unidad Técnica de Fiscalización.",
      "El proyecto.",
      "El Consejo General.",
      "Cualquiera de los anteriores según contexto.",
    ],
    correctIndex: 2,
    explanation:
      "Por concordancia de género y por el contexto de aprobación (acto que compete al Consejo General), 'Este' refiere al Consejo General, antecedente inmediato masculino.",
    trap: "Confundir referencia con proximidad textual absoluta; aquí coincide, pero la concordancia define.",
  },
  {
    id: "len-007",
    area: "lenguaje",
    type: "directo",
    difficulty: "experto",
    topic: "Falacias argumentativas",
    prompt:
      "En un debate, un consejero afirma: 'Esa propuesta de reforma no puede ser buena porque proviene de un grupo minoritario sin experiencia.' ¿Qué falacia comete?",
    options: [
      "Ad hominem",
      "Falsa causa",
      "Ad populum",
      "Apelación a la autoridad",
    ],
    correctIndex: 0,
    explanation:
      "Descalifica la propuesta por el origen del proponente (su condición minoritaria/sin experiencia), no por el contenido. Es ad hominem circunstancial.",
    distractorExplanations: {
      "1": "Falsa causa atribuye causalidad incorrecta.",
      "2": "Ad populum apela a la mayoría.",
      "3": "Apelación a autoridad invoca fuente experta.",
    },
  },
  {
    id: "len-008",
    area: "lenguaje",
    type: "completamiento",
    difficulty: "medio",
    topic: "Vocabulario técnico",
    prompt:
      "La ____ de los informes anuales y de campaña por parte de los partidos políticos es obligación derivada del régimen de rendición de cuentas.",
    options: ["emisión", "presentación", "divulgación", "ratificación"],
    correctIndex: 1,
    explanation:
      "Los partidos deben 'presentar' sus informes ante la autoridad fiscalizadora; 'emisión' y 'divulgación' son actos posteriores; 'ratificación' no aplica.",
  },
  {
    id: "len-009",
    area: "lenguaje",
    type: "directo",
    difficulty: "alto",
    topic: "Tono y registro",
    prompt:
      "¿Cuál redacción es la MÁS adecuada para un oficio formal de requerimiento?",
    options: [
      "Oye, necesitamos que mandes el informe ya.",
      "Con fundamento en el artículo 199 de la LGIPE, se le requiere la remisión del informe correspondiente en el plazo legal.",
      "Por favor, si pueden, manden la info cuando gusten.",
      "Manden el documento o habrá consecuencias.",
    ],
    correctIndex: 1,
    explanation:
      "El lenguaje jurídico-administrativo requiere fundamentación, formalidad y claridad en el plazo. Las demás son informales, vagas o amenazantes.",
  },
  {
    id: "len-010",
    area: "lenguaje",
    type: "ordenamiento",
    difficulty: "medio",
    topic: "Redacción de párrafo",
    prompt: "Ordene las oraciones para formar un párrafo coherente:",
    items: [
      "En consecuencia, se acordó iniciar el procedimiento sancionador.",
      "La Unidad Técnica recibió una queja el 12 de marzo.",
      "Tras el análisis preliminar, se advirtieron indicios de infracción.",
      "El expediente fue turnado a la Comisión competente.",
    ],
    correctOrder: [1, 2, 0, 3],
    explanation:
      "Inicio (queja) → análisis (indicios) → consecuencia (inicio del procedimiento) → acto posterior (turnar expediente).",
  },
  {
    id: "len-011",
    area: "lenguaje",
    type: "directo",
    difficulty: "experto",
    topic: "Ambigüedad",
    prompt:
      "'El consejero denunció al representante del partido con pruebas falsas.' ¿Por qué es ambigua?",
    options: [
      "Por error ortográfico.",
      "Porque 'con pruebas falsas' puede modificar a 'denunció' o a 'representante'.",
      "Porque falta sujeto.",
      "Porque mezcla tiempos verbales.",
    ],
    correctIndex: 1,
    explanation:
      "Ambigüedad sintáctica por alcance del modificador: ¿quién usó pruebas falsas, el consejero al denunciar o el representante al actuar?",
    trap: "Identificar ambigüedad estructural, no léxica.",
  },
  {
    id: "len-012",
    area: "lenguaje",
    type: "directo",
    difficulty: "medio",
    topic: "Sinonimia contextual",
    prompt:
      "En 'la resolución fue dictada con apego irrestricto a la normativa', 'irrestricto' equivale a:",
    options: ["parcial", "total", "opcional", "discrecional"],
    correctIndex: 1,
    explanation: "'Irrestricto' significa sin restricciones, total, pleno.",
  },
  {
    id: "len-013",
    area: "lenguaje",
    type: "relacion",
    difficulty: "alto",
    topic: "Tipos de texto",
    prompt: "Relacione cada tipo de texto con su función predominante:",
    left: ["Sentencia", "Lineamiento", "Informe", "Acuerdo"],
    right: [
      "Regula hacia el futuro",
      "Rinde cuenta de lo realizado",
      "Decide caso concreto",
      "Establece voluntad colegiada",
    ],
    correctMap: [2, 0, 1, 3],
    explanation:
      "Sentencia decide; lineamiento regula; informe rinde cuenta; acuerdo expresa voluntad del órgano colegiado.",
  },
  {
    id: "len-014",
    area: "lenguaje",
    type: "directo",
    difficulty: "alto",
    topic: "Argumentación",
    prompt:
      "Premisa: 'Toda sanción desproporcionada vulnera el debido proceso.' Premisa: 'La multa impuesta es desproporcionada.' ¿Qué conclusión se sigue válidamente?",
    options: [
      "La multa es legal.",
      "La multa vulnera el debido proceso.",
      "El debido proceso es irrelevante.",
      "La desproporción es un criterio subjetivo.",
    ],
    correctIndex: 1,
    explanation:
      "Silogismo modus ponens: si toda A es B y X es A, entonces X es B.",
  },
  {
    id: "len-015",
    area: "lenguaje",
    type: "completamiento",
    difficulty: "experto",
    topic: "Precisión jurídica",
    prompt:
      "El acto se considera ____ cuando cumple con los requisitos de validez, aunque no haya producido aún sus efectos.",
    options: ["inexistente", "nulo", "perfecto", "eficaz"],
    correctIndex: 2,
    explanation:
      "'Perfecto' = reúne elementos de validez. 'Eficaz' = produce efectos. Un acto puede ser perfecto sin ser aún eficaz.",
    trap: "Confundir validez con eficacia.",
  },
  {
    id: "len-016",
    area: "lenguaje",
    type: "directo",
    difficulty: "medio",
    topic: "Idea principal",
    prompt:
      "Texto: 'El principio de máxima publicidad no es absoluto; admite excepciones fundadas en protección de datos personales y seguridad nacional.' ¿Cuál es la idea principal?",
    options: [
      "La máxima publicidad no tiene excepciones.",
      "Existen excepciones legítimas al principio de máxima publicidad.",
      "La protección de datos es más importante que la transparencia.",
      "La seguridad nacional prohíbe toda información pública.",
    ],
    correctIndex: 1,
    explanation:
      "La tesis central es que el principio admite excepciones, no que se niegue ni que una excepción domine sobre la regla.",
    trap: "Opciones absolutistas o que jerarquizan sin base son incorrectas.",
  },
  {
    id: "len-017",
    area: "lenguaje",
    type: "completamiento",
    difficulty: "medio",
    topic: "Conectores",
    prompt:
      "La autoridad notificó al sujeto obligado; _____, éste no presentó alegatos _____ feneció el plazo.",
    options: [
      "sin embargo / antes de que",
      "por lo tanto / cuando",
      "no obstante / una vez que",
      "además / mientras",
    ],
    correctIndex: 2,
    explanation:
      "'No obstante' expresa contraste con la notificación; 'una vez que' indica el momento posterior al fenecimiento.",
  },
  {
    id: "len-018",
    area: "lenguaje",
    type: "directo",
    difficulty: "alto",
    topic: "Sinónimos jurídicos",
    prompt:
      "En materia sancionadora, 'conducta culposa' se acerca más al significado de:",
    options: [
      "Acción con intención deliberada.",
      "Acción negligente sin intención dolosa.",
      "Omisión justificada.",
      "Falta leve automáticamente excusable.",
    ],
    correctIndex: 1,
    explanation:
      "La culpa (sin dolo) se caracteriza por negligencia, imprudencia o falta de cuidado exigible.",
  },
  {
    id: "len-019",
    area: "lenguaje",
    type: "ordenamiento",
    difficulty: "alto",
    topic: "Estructura de resolución",
    prompt:
      "Ordena las partes típicas de una resolución del Consejo General:",
    items: [
      "Resolutivos",
      "Considerandos",
      "Antecedentes",
      "Proemio",
    ],
    correctOrder: [3, 2, 1, 0],
    explanation:
      "Proemio (identificación) → Antecedentes (hechos) → Considerandos (argumentación jurídica) → Resolutivos (decisiones).",
  },
  {
    id: "len-020",
    area: "lenguaje",
    type: "directo",
    difficulty: "medio",
    topic: "Inferencia",
    prompt:
      "Un acuerdo señala: 'La omisión reiterada de reportar será considerada conducta agravada.' ¿Qué se infiere?",
    options: [
      "Una sola omisión ya es grave.",
      "La reiteración es factor agravante, no la omisión aislada.",
      "No se sanciona la omisión si es ocasional.",
      "Las omisiones nunca son relevantes.",
    ],
    correctIndex: 1,
    explanation:
      "La clave es 'reiterada': la agravación se condiciona a la repetición. No se afirma que la omisión aislada quede exenta.",
    trap: "Confundir 'agravada por reiteración' con 'siempre grave' o 'no sancionable'.",
  },
  {
    id: "len-021",
    area: "lenguaje",
    type: "relacion",
    difficulty: "alto",
    topic: "Términos del debido proceso",
    prompt: "Relaciona cada término con su definición:",
    left: [
      "Legalidad",
      "Motivación",
      "Congruencia",
      "Exhaustividad",
    ],
    right: [
      "Estudio de todos los agravios y pruebas ofrecidos",
      "Fundamento en norma aplicable",
      "Correspondencia entre lo pedido y lo resuelto",
      "Expresión de razones que soportan la decisión",
    ],
    correctMap: [1, 3, 2, 0],
    explanation:
      "Legalidad→norma; Motivación→razones; Congruencia→lo pedido y resuelto; Exhaustividad→estudio integral.",
  },
  {
    id: "len-022",
    area: "lenguaje",
    type: "directo",
    difficulty: "experto",
    topic: "Interpretación sistemática",
    prompt:
      "'La norma debe leerse en conjunto con los principios constitucionales y convencionales.' Esto describe:",
    options: [
      "Interpretación literal.",
      "Interpretación sistemática y conforme.",
      "Analogía in malam partem.",
      "Discrecionalidad absoluta del juzgador.",
    ],
    correctIndex: 1,
    explanation:
      "Interpretación sistemática y conforme integra el texto con principios constitucionales y tratados (control convencional ex officio).",
  },
  {
    id: "len-023",
    area: "lenguaje",
    type: "directo",
    difficulty: "medio",
    topic: "Falacias",
    prompt:
      "Afirmar que una sanción es justa 'porque siempre se ha aplicado así' constituye:",
    options: [
      "Argumento de autoridad válido.",
      "Falacia ad traditionem (apelación a la tradición).",
      "Razonamiento jurídico impecable.",
      "Aplicación del principio pro persona.",
    ],
    correctIndex: 1,
    explanation:
      "La falacia ad traditionem justifica por mera costumbre, sin valorar fundamento actual.",
  },
  {
    id: "len-024",
    area: "lenguaje",
    type: "completamiento",
    difficulty: "alto",
    topic: "Concordancia",
    prompt:
      "Los sujetos obligados _____ presentar informes y _____ con la normativa aplicable.",
    options: [
      "debe / cumplir",
      "deben / cumplir",
      "deben / cumple",
      "debe / cumplen",
    ],
    correctIndex: 1,
    explanation:
      "Plural ('sujetos obligados') requiere 'deben'; el infinitivo 'cumplir' enlaza con 'deben'.",
  },
  {
    id: "len-025",
    area: "lenguaje",
    type: "directo",
    difficulty: "experto",
    topic: "Precisión",
    prompt:
      "La palabra 'prescripción' en derecho electoral sancionador refiere a:",
    options: [
      "Adquisición de un derecho por posesión.",
      "Extinción de la facultad sancionadora por el transcurso del tiempo.",
      "Recomendación médica obligatoria.",
      "Plazo para presentar una queja constitucional.",
    ],
    correctIndex: 1,
    explanation:
      "En derecho sancionador, prescripción = extinción de la facultad por tiempo; no confundir con prescripción adquisitiva civil.",
    trap: "El distractor 0 es el significado civil; no aplica en materia sancionadora.",
  },
  {
    id: "len-026",
    area: "lenguaje",
    type: "directo",
    difficulty: "medio",
    topic: "Lectura estratégica",
    prompt:
      "Cuando un reactivo usa 'EXCEPTO', el candidato debe:",
    options: [
      "Elegir la opción verdadera.",
      "Elegir la opción que NO pertenece al conjunto afirmado.",
      "Responder la primera opción siempre.",
      "Dejar en blanco.",
    ],
    correctIndex: 1,
    explanation:
      "'Excepto' invierte la lógica: se busca la opción falsa o la que no encaja.",
  },
  {
    id: "len-027",
    area: "lenguaje",
    type: "directo",
    difficulty: "alto",
    topic: "Analogía",
    prompt:
      "Argumento: 'Así como una multa busca desincentivar, la amonestación pública busca disuadir.' Esto es:",
    options: [
      "Petición de principio.",
      "Razonamiento analógico.",
      "Falacia ad hominem.",
      "Silogismo categórico.",
    ],
    correctIndex: 1,
    explanation:
      "Compara dos sanciones con función similar (disuasiva) — razonamiento por analogía.",
  },
];
