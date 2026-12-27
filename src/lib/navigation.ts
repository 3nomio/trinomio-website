export const spanishNav = [
  { label: "Inicio", href: "/es" },
  { label: "EFI", href: "/es/efi" },
  { label: "Quiénes somos", href: "/es/quienes-somos" },
  { label: "Insights", href: "/es/insights" },
  { label: "Contacto", href: "/es/contacto" },
] as const;

// Pie de página. Las páginas retiradas se redirigen en next.config.ts.
export const spanishSecondaryLinks = [
  { label: "Glosario", href: "/es/glosario" },
  { label: "Contacto", href: "/es/contacto" },
] as const;

export type ContextualLink = {
  label: string;
  href: string;
  meta?: string;
};

export const primaryLoopLinks = [
  {
    label: "La pregunta cambió",
    href: "/es",
    meta: "De activos sueltos a un portafolio en el tiempo",
  },
  {
    label: "Conocer quiénes somos",
    href: "/es/quienes-somos",
    meta: "Del portafolio de energía al mercado de capitales",
  },
  {
    label: "Explorar EFI",
    href: "/es/efi",
    meta: "Demostrar y estructurar el valor energético",
  },
  {
    label: "Ver el trabajo en curso",
    href: "/es/quienes-somos#trabajo-en-curso",
    meta: "SANSES: contrato firmado con Coopesantos",
  },
  {
    label: "Leer Insight relacionado",
    href: "/es/insights/capa-empresa-energia-capital",
    meta: "Marco escrito de Energía → Empresa ← Capital",
  },
  {
    label: "Consultar el glosario",
    href: "/es/glosario",
    meta: "Lenguaje para energía, empresa, riesgo y capital",
  },
  {
    label: "Iniciar una conversación",
    href: "/es/contacto",
    meta: "Rutas para estructurar oportunidad y capital",
  },
] as const satisfies readonly ContextualLink[];

export const frameworkLinks = {
  transition: [
    primaryLoopLinks[1],
    {
      label: "Ver el puente al capital",
      href: "/es#puente",
      meta: "Del diagnóstico a la estructuración",
    },
    {
      label: "Leer resiliencia estructural",
      href: "/es/insights/resiliencia-estructuras-insuficientes",
      meta: "Por qué las estructuras existentes no bastan",
    },
  ],
  doctrine: [
    primaryLoopLinks[0],
    {
      label: "Ver el puente al capital",
      href: "/es#puente",
      meta: "Del diagnóstico a la estructuración",
    },
    {
      label: "De Project Finance a FICR",
      href: "/es/insights/underwriting-activos-distribuidos",
      meta: "Bankability de proyecto y escala de transición",
    },
  ],
  labs: [
    {
      label: "Explorar EFI",
      href: "/es/efi",
      meta: "Validar hipótesis: descubrir, separar y transferir valor",
    },
    primaryLoopLinks[1],
    {
      label: "Leer infraestructura programable",
      href: "/es/insights/infraestructura-programable-cash-flow",
      meta: "Datos operativos y cash-flow",
    },
  ],
  proof: [
    primaryLoopLinks[3],
    {
      label: "De Project Finance a FICR",
      href: "/es/insights/underwriting-activos-distribuidos",
      meta: "De EE a capital-market intermediation",
    },
    {
      label: "Contactar por estructura",
      href: "/es/contacto#rutas",
      meta: "Mandatos de ejecución y capital",
    },
  ],
} as const satisfies Record<string, readonly ContextualLink[]>;

export const audienceLoops = [
  {
    match: "Propietarios de tierra",
    label: "Estructurar tierra energética",
    href: "/es/contacto",
  },
  {
    match: "Instituciones Financieras",
    label: "Cómo entra el capital",
    href: "/es/insights/underwriting-activos-distribuidos",
  },
  {
    match: "Entidades Distribuidoras",
    label: "Ver la tesis para distribuidoras",
    href: "/es/efi",
  },
  {
    match: "Utilities y operadores energéticos",
    label: "Ver la tesis para el sector",
    href: "/es/efi",
  },
  {
    match: "Generadores privados",
    label: "Ver el puente al capital",
    href: "/es#puente",
  },
  {
    match: "Grandes consumidores energéticos",
    label: "Ver cómo trabajamos",
    href: "/es/efi",
  },
] as const;

export function getAudienceLoop(title: string) {
  return audienceLoops.find((loop) => title.includes(loop.match));
}
