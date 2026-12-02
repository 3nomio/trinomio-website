export const doctrine = ["Energía", "Empresa", "Capital"] as const;

export const pillars = [
  {
    title: "Energía",
    eyebrow: "Función energética",
    description:
      "Generación distribuida, almacenamiento, carga, dispatch y flexibilidad definen dónde puede aparecer excedente operativo.",
  },
  {
    title: "Empresa",
    eyebrow: "Unidad de traducción",
    description:
      "Empresas Energéticas, Capa Activo, contratos, gobernanza y disciplina de flujos convierten excedente energético en estructuras financiables.",
  },
  {
    title: "Capital",
    eyebrow: "Disciplina de escala",
    description:
      "Capacidad de pago, plazo, riesgo, disciplina de crédito y construcción de portafolios definen qué flujos pueden sostener capital institucional.",
  },
] as const;

// Tres capacidades complementarias (no tres metodologías independientes).
export const capabilities = [
  {
    name: "3Labs",
    verb: "Anticipar",
    question: "¿Hacia dónde se mueve el valor?",
    text: "Prospectiva sectorial y capacidades dinámicas: leemos las fuerzas que transforman la economía antes de que tengan precio.",
    result: "Hipótesis, escenarios, señales y prioridades de preparación.",
    href: "/es/3labs",
    cta: "Ver 3Labs",
  },
  {
    name: "EFI",
    verb: "Demostrar y estructurar",
    question: "¿Cómo demostramos y estructuramos ese valor?",
    text: "Energy Finance Integration: descubrimos, evaluamos, normalizamos y transferimos el valor energético hacia el capital.",
    result: "Activos y carteras evaluables, comparables y estructurables.",
    href: "/es/efi",
    cta: "Ver EFI",
  },
  {
    name: "Empresas",
    verb: "Capturar",
    question: "¿Quién captura el valor a lo largo del tiempo?",
    text: "Incubación de Empresas Energéticas: empresas adaptativas capaces de realizar y renovar ese valor.",
    result: "Empresas financiables que aprenden y se reconfiguran.",
    href: "/es/energia-empresa-capital",
    cta: "Ver Empresas",
  },
] as const;

// Bucle iterativo: no es una correspondencia uno a uno entre etapas.
export const valueLoop = [
  "Prospectiva",
  "Hipótesis y escenarios",
  "EFI",
  "Decisiones y estructuras empresariales",
  "Resultados operativos y aprendizaje",
] as const;

export const interlocutors = [
  {
    title: "Empresas",
    text: "Que quieren convertir su exposición energética en una ventaja competitiva medible.",
  },
  {
    title: "Distribuidoras y cooperativas",
    text: "Que enfrentan generación distribuida, electrificación y nuevas reglas de mercado.",
  },
  {
    title: "Instituciones financieras",
    text: "Que buscan exposición legible y verificable a la transición energética.",
  },
  {
    title: "Inversionistas",
    text: "Que evalúan empresas y carteras energéticas con disciplina de riesgo y rendimiento.",
  },
  {
    title: "Aliados",
    text: "Técnicos, legales y estratégicos que colaboran en la estructuración.",
  },
] as const;

// English counterparts (same structure as the Spanish data above).
export const pillarsEn = [
  {
    title: "Energy",
    eyebrow: "Energy function",
    description:
      "Distributed generation, storage, load, dispatch and flexibility define where operating surplus can appear.",
  },
  {
    title: "Firm",
    eyebrow: "Translation unit",
    description:
      "Energy Enterprises, the asset layer, contracts, governance and cash-flow discipline turn energy surplus into financeable structures.",
  },
  {
    title: "Capital",
    eyebrow: "Discipline of scale",
    description:
      "Debt capacity, tenor, risk, credit discipline and portfolio construction define which flows can support institutional capital.",
  },
] as const;

export const capabilitiesEn = [
  {
    name: "3Labs",
    verb: "Anticipate",
    question: "Where is value moving?",
    text: "Sector foresight and dynamic capabilities: we read the forces reshaping the economy before they have a price.",
    result: "Hypotheses, scenarios, signals and readiness priorities.",
    href: "/en/3labs",
    cta: "See 3Labs",
  },
  {
    name: "EFI",
    verb: "Demonstrate and structure",
    question: "How do we demonstrate and structure that value?",
    text: "Energy Finance Integration: we discover, evaluate, normalize and transfer energy value toward capital.",
    result: "Assets and portfolios that can be evaluated, compared and structured.",
    href: "/en/efi",
    cta: "See EFI",
  },
  {
    name: "Enterprises",
    verb: "Capture",
    question: "Who captures the value over time?",
    text: "Incubating Energy Enterprises: adaptive companies able to realize and renew that value.",
    result: "Financeable enterprises that learn and reconfigure.",
    href: "/en/enterprises",
    cta: "See Enterprises",
  },
] as const;

export const valueLoopEn = [
  "Foresight",
  "Hypotheses and scenarios",
  "EFI",
  "Decisions and enterprise structures",
  "Operating results and learning",
] as const;

export const interlocutorsEn = [
  {
    title: "Companies",
    text: "That want to turn their energy exposure into a measurable competitive advantage.",
  },
  {
    title: "Utilities and cooperatives",
    text: "Facing distributed generation, electrification and new market rules.",
  },
  {
    title: "Financial institutions",
    text: "Seeking legible, verifiable exposure to the energy transition.",
  },
  {
    title: "Investors",
    text: "Evaluating energy enterprises and portfolios with risk-return discipline.",
  },
  {
    title: "Partners",
    text: "Technical, legal and strategic allies who collaborate on structuring.",
  },
] as const;

export const collaborationAreas = [
  {
    title: "Diagnóstico de Transición",
    forWhom:
      "Para instituciones que necesitan entender riesgos, oportunidades y posicionamiento bajo la transición energética.",
    outcome:
      "Entrega una lectura clara de exposición, presión energética, potencial estratégico y prioridades de decisión.",
  },
  {
    title: "Estructuración Energía → Empresa ← Capital",
    forWhom:
      "Para oportunidades energéticas que deben convertirse en Empresas Energéticas.",
    outcome:
      "Organiza activos, contratos, operación, gobierno, flujos y disciplina de capital para pasar de potencial energético estratégico a activo bancable.",
  },
  {
    title: "Arquitectura de Inversión",
    forWhom:
      "Para bancos, vehículos de inversión y capital privado que buscan exposición estructurada a la transición.",
    outcome:
      "Conecta bancabilidad, vehículos temáticos de inversión, portafolios, riesgos y rutas de escala para participar con disciplina institucional.",
  },
  {
    title: "Gobernanza, ERM y Doble Materialidad",
    forWhom:
      "Para juntas directivas e instituciones que necesitan leer riesgos extrafinancieros y capacidad de adaptación.",
    outcome:
      "Conecta transición, gobierno, gestión de riesgo y materialidad con decisiones de capital.",
  },
  {
    title: "Preparación Institucional",
    forWhom:
      "Para equipos que necesitan talleres, sesiones ejecutivas y transferencia de criterios de inversión.",
    outcome:
      "Alinea lenguaje, marcos de análisis y criterios internos para evaluar oportunidades de transición.",
  },
] as const;

export const institutionalAudiences = [
  {
    title: "Entidades Distribuidoras",
    problem:
      "Enfrentan redes, usuarios y balances que cambian con generación distribuida, electrificación y nuevas formas de demanda.",
    help:
      "Trinomio traduce señales de régimen en Capa Empresa, rutas de inversión y arquitectura bancable antes del cambio regulatorio.",
    outcome:
      "Protección del modelo solidario con más energía, flexibilidad e inversión estructurada.",
  },
  {
    title: "Instituciones Financieras",
    problem:
      "Necesitan entender cómo participar en la transición sin tomar exposición dispersa o difícil de gobernar.",
    help:
      "Trinomio traduce apetito de riesgo, capacidad de pago, plazo y disciplina de crédito en criterios de underwriting, vehículos de inversión y lógica de portafolio.",
    outcome:
      "Exposición más legible a flujos energéticos, riesgos comprimidos y vehículos repetibles.",
  },
  {
    title: "Utilities y operadores energéticos",
    problem:
      "Deben convertir operación, activos distribuidos y señales regulatorias en decisiones de largo plazo.",
    help:
      "Trinomio ordena rutas desde función energética hasta plataforma financiable, con contratos, gobierno, riesgo y capital.",
    outcome:
      "Estructuras de transición para pasar de operación energética a activos bancables escalables.",
  },
  {
    title: "Generadores privados",
    problem:
      "Tienen activos u oportunidades energéticas que no siempre son legibles para bancos o inversionistas.",
    help:
      "Trinomio ayuda a convertir excedente operativo en estructura de ejecución, vehículo de proyecto y ruta de financiamiento.",
    outcome:
      "Mayor claridad sobre propiedad, contratos, riesgo, operación, bankability y acceso a capital.",
  },
  {
    title: "Grandes consumidores energéticos",
    problem:
      "La energía afecta costo, continuidad, resiliencia y competitividad, pero suele tratarse como gasto operativo.",
    help:
      "Trinomio analiza carga, suministro, Solar-UPS, resiliencia, continuidad y opciones de estructura empresarial o contractual.",
    outcome:
      "Demanda, confiabilidad y energía de calidad convertidas en lógica de flujo bancable.",
  },
  {
    title: "Propietarios de tierra",
    problem:
      "Cuentan con tierra o recurso potencial, pero necesitan convertirlo en una oportunidad institucionalmente financiable.",
    help:
      "Trinomio evalúa vocación solar, BESS, small hydro, autoconsumo, exceso a red, socios, contratos y lógica de empresa.",
    outcome:
      "Una ruta para transformar tierra con potencial en activo energético bancable y financiable.",
  },
] as const;

export const institutionalTraction = [
  {
    title: "SANSES: contrato firmado con Coopesantos",
    text:
      "Contrato de compra de energía firmado, en proceso hacia su fecha de operación comercial (COD). SANSES muestra cómo una oportunidad solar se convierte en una estructura gobernada: contratos, vehículo de proyecto, gobierno y relación con una Entidad Distribuidora. Solar es el primer caso, no el límite del modelo.",
  },
  {
    title: "Nuevas Empresas Energéticas",
    text:
      "Hemos iniciado relaciones para formarlas y con instituciones financieras consolidadas de Costa Rica. Actualizaremos esta sección a medida que cada estructura alcance su siguiente etapa.",
  },
] as const;
