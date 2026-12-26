import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { OrbitalDivider } from "@/components/OrbitalDivider";
import { SectionHeading } from "@/components/SectionHeading";
import { Fragment } from "react";

type Locale = "es" | "en";
type Item = { title: string; text: string };
// focus marks the D2 normalization step, the visual centre of EFI 02.
type Step = { label: string; detail?: readonly string[]; focus?: boolean };

type FrameworkCopy = {
  homeHref: string;
  hero: { eyebrow: string; title: string; text: string; primary: string; secondary: string };
  dims: {
    eyebrow: string;
    title: string;
    description: string;
    figureTitle: string;
    gate: string;
    boundaryLabel: string;
    connectors: readonly [string, string];
    statement: string;
    statement2: string;
    thread: string;
    caption: string;
  };
  boundaries: readonly { code: string; name: string; boundary: string; text: string; steps: readonly Step[] }[];
  d1: {
    title: string;
    lead: string;
    outcomesLabel: string;
    outcomes: readonly Item[];
    principle: string;
    points: readonly string[];
    index: string; indexText: string; resultLabel: string; result: string };
  d2: {
    title: string;
    capture: string;
    points: readonly Item[];
    heartLabel: string;
    heart: string;
    normalization: readonly string[];
    precedentLabel: string;
    precedent: string;
    localLabel: string;
    local: string;
    mv: { label: string; lead: string; text: string };
  };
  d3: { title: string; quote: string; quote2: string; points: readonly string[]; note: string };
  rules: { eyebrow: string; title: string; items: readonly Item[]; outputLabel: string; output: string; back: string; backHref: string; next: string; nextHref: string };
};

// EFI 02 tones: Energy (cyan), Firm (green), Capital (electric blue).
const DIMENSION_TONES = [
  { border: "border-t-trinomio-cyan", text: "text-trinomio-cyan" },
  { border: "border-t-trinomio-green", text: "text-trinomio-green" },
  { border: "border-t-trinomio-blue", text: "text-trinomio-blue" },
] as const;

const copy: Record<Locale, FrameworkCopy> = {
  es: {
    homeHref: "/es",
    hero: {
      eyebrow: "EFI — Energy Finance Integration",
      title: "Del valor energético al capital sostenible.",
      text: "EFI transforma oportunidades energéticas en activos y carteras evaluables, comparables y estructurables para el capital. Es un marco de integración, no un índice.",
      primary: "Ver las tres dimensiones",
      secondary: "EFI aplicado a distribuidoras",
    },
    dims: {
      eyebrow: "Tres dimensiones, tres fronteras",
      title: "Descubrir el valor en el sistema. Evaluar cuánto captura la empresa. Estructurarlo para atraer capital.",
      description:
        "Cada dimensión trabaja sobre una frontera de medición declarada. Una puerta de admisión va primero; la trazabilidad recorre todo el ciclo.",
      figureTitle: "Del potencial energético al valor invertible",
      gate: "Puerta de admisión: legalidad · elegibilidad · aceptabilidad · sostenibilidad",
      boundaryLabel: "Frontera",
      connectors: ["Tarifas · regulación · contratos", "Estructuración · riesgos"],
      statement: "El valor del sistema no se convierte automáticamente en flujo de caja de la empresa.",
      statement2: "La normalización permite comparar; la estructuración financiera permite transferir valor.",
      thread: "Hilo de trazabilidad durante toda la vida de la inversión",
      caption:
        "Sistema → perímetro → portafolio. La gestión energética (EMS) es una capa operativa que habilita la interfaz entre D2 y D3; no es una cuarta dimensión.",
    },
    boundaries: [
      { code: "D1", name: "Descubrimiento de Valor", boundary: "Energía · Sistema", text: "¿Dónde, cuándo y cómo puede crearse valor económico?", steps: [{ label: "Potencial de los recursos" }, { label: "Optimización integral del sistema", detail: ["Diseño · Operación"] }, { label: "Valor económico para el sistema" }] },
      { code: "D2", name: "Evaluación del Valor", boundary: "Empresa · Perímetro", text: "¿Cuánto de ese valor puede capturar la empresa?", steps: [{ label: "Captura y aislamiento de valor", detail: ["Flujos incrementales por inversión"] }, { label: "Normalización", detail: ["Desempeño · Riesgo · Materialidad", "Criterios comunes · Evidencia verificada"], focus: true }, { label: "Perfiles de inversión comparables", detail: ["Formación de portafolios"] }] },
      { code: "D3", name: "Estructuración del Valor", boundary: "Capital · Portafolio", text: "¿Cómo puede ese valor atraer capital?", steps: [{ label: "Estructuración financiera y jurídica", detail: ["Contratos · Asignación de riesgos"] }, { label: "Movilización de capital", detail: ["Financiamiento · Transferencia de valor"] }, { label: "Activos financieros invertibles", detail: ["Sujetos a bancabilidad"] }] },
    ],
    d1: {
      title: "Descubrimiento de Valor: dónde, cuándo y cómo puede crearse valor económico.",
      lead:
        "Optimizamos el diseño y la operación de los sistemas energéticos para identificar dónde, cuándo y cómo puede crearse valor económico. No partimos solo de la infraestructura existente: evaluamos también qué conviene construir, dónde y de qué tamaño.",
      outcomesLabel: "Lo que entrega D1",
      outcomes: [
        { title: "Selección de tecnologías", text: "Qué recursos conviene incorporar." },
        { title: "Ubicación y capacidad", text: "Dónde y de qué tamaño." },
        { title: "Integración", text: "Cómo se complementan las plantas actuales y los nuevos recursos." },
        { title: "Operación eficiente", text: "Cómo opera el sistema completo, hora a hora y estación a estación." },
        { title: "Oportunidades económicas", text: "Dónde un recurso alivia una limitación del sistema y, por eso, crea valor." },
      ],
      principle:
        "El valor de un recurso no es una propiedad de su tecnología: depende de cómo se integra con los límites físicos del sistema, en cada lugar y en cada momento.",
      points: [
        "Comparamos las condiciones presentes con escenarios futuros plausibles provenientes de 3Labs.",
      ],
      index: "Índice EFI = MEV / LCOE",
      indexText:
        "El índice compara el valor energético marginal (MEV) con el costo nivelado de la energía (LCOE). Es un diagnóstico referencial y provisional: orienta, pero no decide. La decisión corresponde al valor presente neto incremental del portafolio, ajustado por riesgo.",
      resultLabel: "Resultado: ",
      result: "oportunidades y evidencia de valor incremental para el sistema. Ese valor todavía no es flujo de caja para la empresa, ni una aprobación de crédito.",
    },
    d2: {
      title: "Evaluación del Valor: cuánto puede capturar la empresa.",
      capture:
        "El valor que crea un sistema energético no se convierte automáticamente en flujo de caja para una empresa. La parte que puede capturar depende de las tarifas, la regulación y los contratos, y de su propia inversión y estructura de costos.",
      points: [
        { title: "Evaluar dentro de la empresa", text: "Inversión y costos de operación, flujos incrementales, rentabilidad frente al costo de capital, liquidez, solvencia, riesgos financieros y no financieros, materialidad financiera y materialidad de impactos ambientales y sociales." },
        { title: "Delimitar el perímetro", text: "Declaramos dónde se mide. Si varios recursos interactúan, evaluamos la configuración conjunta y evitamos la doble contabilización." },
        { title: "Medir y verificar", text: "Frente a líneas base declaradas, ajustando las condiciones relevantes, identificando la incertidumbre y documentando la trazabilidad, durante toda la vida de la inversión." },
      ],
      heartLabel: "El corazón de D2",
      heart: "La normalización conecta la infraestructura energética distribuida con las finanzas verdes institucionales.",
      normalization: [
        "No homogeneizamos tecnologías: homogeneizamos criterios, unidades comparables y calidad de evidencia.",
        "Distinguimos energía eléctrica, energía térmica, potencia y flexibilidad, flujos monetarios y resultados ambientales. No sumamos magnitudes incompatibles.",
        "Estandarizamos la información contractual, financiera y no financiera para agregar activos heterogéneos en carteras comparables, sin ocultar sus diferencias de riesgo.",
      ],
      precedentLabel: "Un precedente institucional",
      precedent:
        "España reconoce ahorros de energía verificados mediante sus certificados de ahorro energético (CAE, conocidos como certificados blancos). Es una referencia de cómo se normaliza un ahorro: línea base, frontera, método y verificación independiente. Un certificado de ahorro no es un crédito de carbono ni un flujo de caja.",
      localLabel: "La referencia local",
      local:
        "La Taxonomía de Finanzas Sostenibles de Costa Rica orienta la evaluación: criterios técnicos de cada actividad, contribución sustancial, no causar daño significativo y salvaguardas aplicables. Ser elegible no es lo mismo que demostrar alineamiento, y una evaluación de doble materialidad no equivale por sí sola a una certificación taxonómica.",
      mv: {
        label: "Medición y verificación",
        lead:
          "La medición y la verificación proporcionan la evidencia que sustenta la normalización del valor aislado de cada inversión. Esto permite comparar activos bajo criterios comunes, preservar su trazabilidad y facilitar su integración en portafolios de inversión.",
        text:
          "En medición y verificación, Trinomio trabaja con aliados que cuentan con profesionales certificados por EVO (PMVA/PMVE), para que los planes y reportes se ajusten al IPMVP®. Esta ruta nos permite decidir más adelante entre un marco propio integrado a EFI o la colaboración continua con terceros especializados.",
      },
    },
    d3: {
      title: "Estructuración del Valor: cómo atraer capital.",
      quote: "La viabilidad económica no garantiza la viabilidad financiera, y esta no garantiza la bancabilidad. La bancabilidad se construye.",
      quote2: "Tampoco la bancabilidad garantiza la elegibilidad verde.",
      points: [
        "Convertimos la información acumulada en arquitectura contractual, financiera e institucional.",
        "Agregamos activos y evidencias; asignamos y mitigamos riesgos; evaluamos correlación y concentración.",
        "Diseñamos flujos de pago, garantías, reservas, covenants y coberturas según el instrumento y los riesgos.",
        "Evaluamos capacidad de servicio de deuda, contrapartes, permisos, gobernanza, riesgos físicos y de transición, impactos ambientales y sociales y requisitos prudenciales.",
        "Consideramos crédito, bonos, titularización o fondos según corresponda, alineando cada estructura al perfil de riesgo-rendimiento y al mandato de sostenibilidad del financiador.",
      ],
      note:
        "La medición, el monitoreo y la divulgación continúan durante la vida de la inversión. EFI no garantiza la aprobación de un financiamiento, una reducción del costo de capital ni el acceso al capital: prepara los activos para que los financiadores puedan evaluarlos.",
    },
    rules: {
      eyebrow: "Reglas transversales",
      title: "Cuatro reglas que recorren las tres dimensiones.",
      items: [
        { title: "Puerta de admisión", text: "Antes de cualquier valoración detallada: legalidad, elegibilidad, aceptabilidad y criterios de sostenibilidad." },
        { title: "Evidencia antes de la etiqueta", text: "El alineamiento se completa y se verifica antes de afirmar una etiqueta verde." },
        { title: "Hilo de trazabilidad", text: "Lo que se mide al inicio acompaña al activo durante todo el ciclo, hasta el financiador." },
        { title: "La agregación no genera energía", text: "Puede mejorar la diversificación y la eficiencia financiera. No crea energía adicional." },
      ],
      outputLabel: "Salida de EFI: ",
      output:
        "activos o portafolios preparados para la evaluación y eventual aprobación de los financiadores, con documentación financiera y no financiera verificable.",
      back: "De dónde vienen las hipótesis",
      backHref: "/es/3labs",
      next: "Quién captura el valor",
      nextHref: "/es/energia-empresa-capital",
    },
  },
  en: {
    homeHref: "/en",
    hero: {
      eyebrow: "EFI — Energy Finance Integration",
      title: "From energy value to sustainable capital.",
      text: "EFI turns energy opportunities into assets and portfolios that capital can evaluate, compare and structure. It is an integration framework, not an index.",
      primary: "See the three dimensions",
      secondary: "EFI applied to utilities",
    },
    dims: {
      eyebrow: "Three dimensions, three boundaries",
      title: "Discover value in the system. Evaluate how much the enterprise captures. Structure it to attract capital.",
      description:
        "Each dimension works on a declared measurement boundary. An admission gate comes first; traceability runs through the whole cycle.",
      figureTitle: "From energy potential to investable value",
      gate: "Admission gate: legality · eligibility · acceptability · sustainability",
      boundaryLabel: "Boundary",
      connectors: ["Tariffs · regulation · contracts", "Structuring · risk allocation"],
      statement: "System value does not automatically become enterprise cash flow.",
      statement2: "Normalization enables comparability; financial structuring enables value transfer.",
      thread: "Traceability thread over the whole life of the investment",
      caption:
        "System → perimeter → portfolio. Energy management (EMS) is an operating layer that enables the interface between D2 and D3; it is not a fourth dimension.",
    },
    boundaries: [
      { code: "D1", name: "Value Discovery", boundary: "Energy · System", text: "Where, when and how can economic value be created?", steps: [{ label: "Physical resource potential" }, { label: "Integrated system optimization", detail: ["Design · Operation"] }, { label: "Economic value for the system" }] },
      { code: "D2", name: "Value Evaluation", boundary: "Firm · Perimeter", text: "How much of that value can the enterprise capture?", steps: [{ label: "Capture and isolate value", detail: ["Incremental cash flows by investment"] }, { label: "Normalization", detail: ["Performance · Risk · Materiality", "Common criteria · Verified evidence"], focus: true }, { label: "Comparable investment profiles", detail: ["Portfolio formation"] }] },
      { code: "D3", name: "Value Structuring", boundary: "Capital · Portfolio", text: "How can that value attract capital?", steps: [{ label: "Financial and legal structuring", detail: ["Contracts · Risk allocation"] }, { label: "Mobilize capital", detail: ["Financing · Value transfer"] }, { label: "Investable financial assets", detail: ["Subject to bankability"] }] },
    ],
    d1: {
      title: "Value Discovery: where, when and how economic value can be created.",
      lead:
        "We optimize the design and operation of energy systems to identify where, when and how economic value can be created. We do not start only from existing infrastructure: we also assess what is worth building, where and at what size.",
      outcomesLabel: "What D1 delivers",
      outcomes: [
        { title: "Technology selection", text: "Which resources are worth adding." },
        { title: "Location and capacity", text: "Where, and at what size." },
        { title: "Integration", text: "How existing plants and new resources complement each other." },
        { title: "Efficient operation", text: "How the whole system runs, hour by hour and season by season." },
        { title: "Economic opportunities", text: "Where a resource relieves a limit of the system and therefore creates value." },
      ],
      principle:
        "The value of a resource is not a property of its technology: it depends on how it fits the physical limits of the system, in each place and at each moment.",
      points: [
        "We compare present conditions with plausible future scenarios coming from 3Labs.",
      ],
      index: "EFI index = MEV / LCOE",
      indexText:
        "The index compares marginal energy value (MEV) with the levelized cost of energy (LCOE). It is a reference, provisional diagnostic: it guides but does not decide. The decision rests on the risk-adjusted incremental net present value of the portfolio.",
      resultLabel: "Result: ",
      result: "opportunities and evidence of incremental value for the system. That value is not yet cash flow for the enterprise, nor a credit approval.",
    },
    d2: {
      title: "Value Evaluation: how much the enterprise can capture.",
      capture:
        "The value an energy system creates does not automatically become cash flow for an enterprise. The share it can capture depends on tariffs, regulation and contracts, and on its own investment and cost structure.",
      points: [
        { title: "Evaluate inside the enterprise", text: "Investment and operating costs, incremental cash flows, return against the cost of capital, liquidity, solvency, financial and non-financial risks, financial materiality and the materiality of environmental and social impacts." },
        { title: "Set the perimeter", text: "We declare where measurement happens. When several resources interact, we evaluate the joint configuration and avoid double counting." },
        { title: "Measure and verify", text: "Against declared baselines, adjusting for relevant conditions, identifying uncertainty and documenting traceability, over the whole life of the investment." },
      ],
      heartLabel: "The heart of D2",
      heart: "Normalization connects distributed energy infrastructure with institutional green finance.",
      normalization: [
        "We do not make technologies uniform: we make criteria, comparable units and the quality of evidence uniform.",
        "We distinguish electricity, heat, capacity and flexibility, monetary flows and environmental results. We never add up incompatible quantities.",
        "We standardize contractual, financial and non-financial information so that heterogeneous assets can be pooled into comparable portfolios without hiding their differences in risk.",
      ],
      precedentLabel: "An institutional precedent",
      precedent:
        "Spain recognizes verified energy savings through its energy-saving certificates (CAE, known as white certificates). They show how a saving is normalized: baseline, boundary, method and independent verification. A savings certificate is neither a carbon credit nor a cash flow.",
      localLabel: "The local reference",
      local:
        "Costa Rica's Sustainable Finance Taxonomy guides the assessment: the technical criteria for each activity, substantial contribution, do no significant harm and the applicable safeguards. Being eligible is not the same as demonstrating alignment, and a double-materiality assessment is not, by itself, a taxonomy certification.",
      mv: {
        label: "Measurement and verification",
        lead:
          "Measurement and verification provide the evidence needed to normalize the value isolated from each investment. This enables assets to be compared against common criteria, preserves traceability and facilitates their aggregation into investment portfolios.",
        text:
          "For measurement and verification, Trinomio works with partners who have EVO-certified professionals (PMVA/PMVE), so that plans and reports conform to the IPMVP®. This path lets us decide later between our own EFI-integrated framework and continued collaboration with specialized third parties.",
      },
    },
    d3: {
      title: "Value Structuring: how to attract capital.",
      quote: "Economic viability does not guarantee financial viability, and financial viability does not guarantee bankability. Bankability is built.",
      quote2: "Nor does bankability guarantee green eligibility.",
      points: [
        "We turn the accumulated information into contractual, financial and institutional architecture.",
        "We pool assets and evidence; allocate and mitigate risks; assess correlation and concentration.",
        "We design payment waterfalls, guarantees, reserves, covenants and hedges according to the instrument and the risks.",
        "We assess debt-service capacity, counterparties, permits, governance, physical and transition risks, environmental and social impacts and prudential requirements.",
        "We consider loans, bonds, securitization or funds as appropriate, aligning each structure with the financier's risk-return profile and sustainability mandate.",
      ],
      note:
        "Measurement, monitoring and disclosure continue over the life of the investment. EFI does not guarantee a financing approval, a lower cost of capital or access to capital: it prepares assets so that financiers can evaluate them.",
    },
    rules: {
      eyebrow: "Cross-cutting rules",
      title: "Four rules that run through all three dimensions.",
      items: [
        { title: "Admission gate", text: "Before any detailed valuation: legality, eligibility, acceptability and sustainability criteria." },
        { title: "Evidence before the label", text: "Alignment is completed and verified before any green label is claimed." },
        { title: "Traceability thread", text: "What is measured at the start stays with the asset through the whole cycle, all the way to the financier." },
        { title: "Pooling does not create energy", text: "It can improve diversification and financial efficiency. It creates no additional energy." },
      ],
      outputLabel: "EFI output: ",
      output:
        "assets or portfolios ready for financiers' evaluation and possible approval, with verifiable financial and non-financial documentation.",
      back: "Where hypotheses come from",
      backHref: "/en/3labs",
      next: "Who captures the value",
      nextHref: "/en/enterprises",
    },
  },
};

function DimensionHeader({ code, title }: { code: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="text-3xl font-semibold text-trinomio-cyan sm:text-4xl">{code}</span>
      <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">{title}</h2>
    </div>
  );
}

// Marco institucional EFI (D1–D3), en español e inglés.
export function EfiFramework({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <>
      <section className="relative overflow-hidden bg-trinomio-navy-deep px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,rgba(23,215,255,0.16),transparent_30rem),radial-gradient(circle_at_80%_28%,rgba(63,224,131,0.11),transparent_30rem),linear-gradient(180deg,var(--navy),var(--navy-deep))]" />
        <div className="adaptive-grid absolute inset-0 opacity-38" />
        <div className="relative mx-auto max-w-7xl">
          <Logo
            className="mb-12 rounded-full bg-white/[0.035] p-2 ring-1 ring-white/10"
            href={t.homeHref}
            imageClassName="h-14 w-auto sm:h-16"
            priority
          />
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-trinomio-green">{t.hero.eyebrow}</p>
          <h1 className="mt-10 max-w-6xl text-[clamp(2.3rem,9vw,3.25rem)] font-semibold leading-[1.05] sm:text-6xl sm:leading-[1.03] lg:text-7xl">
            {t.hero.title}
          </h1>
          <p className="mt-8 max-w-4xl text-xl leading-8 text-[#E2E6E9]/92">{t.hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#dimensiones">{t.hero.primary}</ButtonLink>
            <ButtonLink href="#aplicacion" variant="secondary">
              {t.hero.secondary}
            </ButtonLink>
          </div>
        </div>
      </section>

      <OrbitalDivider />

      <section className="institutional-section scroll-mt-24 bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32" id="dimensiones">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={t.dims.eyebrow} title={t.dims.title} description={t.dims.description} />
          <figure className="diagram-stage relative mt-12 overflow-hidden p-5 sm:p-8">
            <div className="adaptive-grid absolute inset-0 opacity-30" />
            <p className="relative border border-dashed border-white/25 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#E2E6E9]/80">
              {t.dims.gate}
            </p>
            <p className="relative mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-white">{t.dims.figureTitle}</p>
            <ol className="relative mt-4 grid items-stretch gap-3 lg:grid-cols-[1fr_6.5rem_1fr_6.5rem_1fr] lg:gap-2">
              {t.boundaries.map((item, index) => {
                const tone = DIMENSION_TONES[index];
                return (
                  <Fragment key={item.code}>
                    <li
                      className={`diagram-card relative flex flex-col border-t-4 p-5 ${tone.border} ${
                        index === 1 ? "ring-1 ring-trinomio-green/45" : ""
                      }`}
                    >
                      <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${tone.text}`}>
                        {item.boundary} · {item.code}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold leading-snug text-white">{item.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
                      <ol className="mt-5 grid gap-1">
                        {item.steps.map((step, stepIndex) => {
                          const last = stepIndex === item.steps.length - 1;
                          return (
                            <li className="grid gap-1" key={step.label}>
                              <span
                                className={
                                  step.focus
                                    ? "border-2 border-trinomio-green bg-trinomio-green/[0.16] px-3 py-3 text-center shadow-[0_0_24px_rgba(63,224,131,0.18)]"
                                    : "border border-white/12 bg-white/[0.05] px-3 py-2 text-center"
                                }
                              >
                                <span
                                  className={`block ${
                                    step.focus
                                      ? "text-lg font-semibold leading-6 text-white"
                                      : `text-sm leading-5 ${last ? "font-semibold text-white" : "text-[#E2E6E9]/90"}`
                                  }`}
                                >
                                  {step.label}
                                </span>
                                {step.detail?.map((line) => (
                                  <span
                                    className={`mt-0.5 block text-xs leading-5 ${step.focus ? "text-white/90" : "text-[#E2E6E9]/70"}`}
                                    key={line}
                                  >
                                    {line}
                                  </span>
                                ))}
                              </span>
                              {!last ? (
                                <span aria-hidden="true" className={`text-center text-sm leading-none ${tone.text}`}>
                                  ↓
                                </span>
                              ) : null}
                            </li>
                          );
                        })}
                      </ol>
                    </li>
                    {index < t.boundaries.length - 1 ? (
                      <li
                        aria-label={`${item.code} → ${t.boundaries[index + 1].code}: ${t.dims.connectors[index]}`}
                        className="flex flex-col items-center justify-center gap-1 py-1 text-center lg:py-0"
                      >
                        <span aria-hidden="true" className="text-2xl leading-none text-trinomio-cyan">
                          <span className="lg:hidden">↓</span>
                          <span className="hidden lg:inline">→</span>
                        </span>
                        <span aria-hidden="true" className="text-xs font-semibold leading-5 text-[#E2E6E9]/82">
                          {t.dims.connectors[index]}
                        </span>
                      </li>
                    ) : null}
                  </Fragment>
                );
              })}
            </ol>
            <p className="relative mt-5 border border-trinomio-green/40 bg-trinomio-green/[0.07] px-4 py-3 text-center text-base font-semibold leading-7 text-white">
              {t.dims.statement}
              <span className="mt-1 block text-sm font-normal leading-6 text-[#E2E6E9]/88">{t.dims.statement2}</span>
            </p>
            <p className="relative mt-4 border-t border-trinomio-cyan/35 pt-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-cyan">
              {t.dims.thread}
            </p>
            <figcaption className="relative mt-5 text-sm leading-6 text-[#E2E6E9]/72">{t.dims.caption}</figcaption>
          </figure>
        </div>
      </section>

      <OrbitalDivider />

      <section className="institutional-section scroll-mt-24 bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32" id="d1">
        <div className="mx-auto max-w-7xl">
          <DimensionHeader code="D1" title={t.d1.title} />
          <p className="mt-10 max-w-5xl text-xl leading-8 text-[#E2E6E9]/92">{t.d1.lead}</p>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-trinomio-green">{t.d1.outcomesLabel}</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.d1.outcomes.map((item) => (
              <li className="context-node border p-5" key={item.title}>
                <h3 className="text-base font-semibold leading-snug text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-5xl border-l-2 border-trinomio-cyan pl-5 text-lg leading-8 text-white">{t.d1.principle}</p>
          {t.d1.points.map((text) => (
            <p className="mt-6 max-w-5xl text-sm leading-6 text-[#E2E6E9]/80" key={text}>
              {text}
            </p>
          ))}
          <div className="accent-callout mt-8 grid gap-6 border p-6 md:grid-cols-[auto_1fr] md:items-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-trinomio-cyan">{t.d1.index}</p>
            <p className="text-sm leading-6 text-[#E2E6E9]/90">{t.d1.indexText}</p>
          </div>
          <p className="mt-6 text-sm leading-6 text-[#E2E6E9]/78">
            <span className="font-semibold text-white">{t.d1.resultLabel}</span>
            {t.d1.result}
          </p>
        </div>
      </section>

      <OrbitalDivider />

      <section className="institutional-section scroll-mt-24 bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32" id="d2">
        <div className="mx-auto max-w-7xl">
          <DimensionHeader code="D2" title={t.d2.title} />
          <p className="accent-callout mt-10 max-w-5xl border p-5 text-lg leading-8 text-white">{t.d2.capture}</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {t.d2.points.map((item) => (
              <li className="context-node border p-5" key={item.title}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
              </li>
            ))}
          </ul>

          <div className="diagram-stage relative mt-10 overflow-hidden border-trinomio-green/45 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trinomio-green">{t.d2.heartLabel}</p>
            <p className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">{t.d2.heart}</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {t.d2.normalization.map((text) => (
                <li className="text-sm leading-6 text-[#E2E6E9]/88" key={text}>
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-trinomio-green/35 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-green">{t.d2.mv.label}</p>
              <p className="mt-3 max-w-5xl text-base leading-7 text-white">{t.d2.mv.lead}</p>
              <p className="mt-3 max-w-5xl text-sm leading-6 text-[#E2E6E9]/86">{t.d2.mv.text}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {[
              { label: t.d2.precedentLabel, text: t.d2.precedent },
              { label: t.d2.localLabel, text: t.d2.local },
            ].map((item) => (
              <article className="flow-card border border-white/12 bg-white/[0.035] p-6" key={item.label}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-cyan">{item.label}</p>
                <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/88">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OrbitalDivider />

      <section className="institutional-section scroll-mt-24 bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32" id="d3">
        <div className="mx-auto max-w-7xl">
          <DimensionHeader code="D3" title={t.d3.title} />
          <div className="accent-callout mt-10 border p-6">
            <p className="text-2xl font-semibold leading-snug text-white sm:text-3xl">{t.d3.quote}</p>
            <p className="mt-3 text-base leading-7 text-[#E2E6E9]/88">{t.d3.quote2}</p>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.d3.points.map((text, index) => (
              <li className="context-node border p-5" key={text}>
                <span className="text-sm text-trinomio-cyan">0{index + 1}</span>
                <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/88">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-4xl text-sm leading-6 text-[#E2E6E9]/72">{t.d3.note}</p>
        </div>
      </section>

      <OrbitalDivider />

      <section className="institutional-section scroll-mt-24 bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32" id="reglas">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={t.rules.eyebrow} title={t.rules.title} />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {t.rules.items.map((item) => (
              <li className="diagram-card p-5" key={item.title}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <p className="text-base leading-7 text-[#E2E6E9]/90">
              <span className="font-semibold text-white">{t.rules.outputLabel}</span>
              {t.rules.output}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={t.rules.backHref}>{t.rules.back}</ButtonLink>
              <ButtonLink href={t.rules.nextHref} variant="secondary">
                {t.rules.next}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
