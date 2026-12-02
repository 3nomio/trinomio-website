import { ButtonLink } from "@/components/ButtonLink";
import { OrbitalDivider } from "@/components/OrbitalDivider";
import { SectionHeading } from "@/components/SectionHeading";

type Locale = "es" | "en";

type Force = { code: string; title: string; text: string; highlight?: boolean };

type ForcesCopy = {
  eyebrow: string;
  title: string;
  description: string;
  listLabel: string;
  forces: readonly Force[];
  highlightLabel: string;
  fieldEyebrow: string;
  fieldTitle: string;
  transversalLabel: string;
  transversal: readonly { title: string; text: string }[];
  exampleEyebrow: string;
  exampleTitle: string;
  exampleDescription: string;
  transmission: readonly string[];
  transmissionNote: string;
  outputsLabel: string;
  outputs: readonly string[];
  outputsNote: string;
  efiCta: string;
  efiHref: string;
  firmCta: string;
  firmHref: string;
};

const copy: Record<Locale, ForcesCopy> = {
  es: {
    eyebrow: "Cuatro fuerzas",
    title: "Cuatro fuerzas cambian las condiciones bajo las cuales se crea valor.",
    description:
      "Las leemos en conjunto. Donde confluyen se abre un campo de oportunidades, que todavía no tiene precio, contrato ni regla.",
    listLabel: "Las cuatro fuerzas, en orden",
    forces: [
      {
        code: "ΔGeo",
        title: "Geopolítica",
        text: "Seguridad energética, combustibles, cadenas de suministro, inflación y competitividad.",
      },
      {
        code: "ΔTech",
        title: "Tecnología",
        text: "Curvas de aprendizaje y costos, semiconductores, electrificación, recursos distribuidos, almacenamiento, digitalización y nuevos modelos de negocio.",
      },
      {
        code: "ΔReg",
        title: "Regulación",
        text: "Leyes, tarifas, acceso a redes, nuevos agentes y estructuras de mercado. En Costa Rica analizamos escenarios de reforma del sistema eléctrico; una iniciativa en discusión es un escenario, no una ley vigente.",
      },
      {
        code: "ΔClimate",
        title: "Cambio y variabilidad climática",
        text: "La fuerza de mayor relevancia contextual en Costa Rica. Distinguimos la tendencia del cambio climático de la variabilidad de El Niño y La Niña, sin atribuir cada episodio al cambio climático.",
        highlight: true,
      },
    ],
    highlightLabel: "Destacada en Costa Rica",
    fieldEyebrow: "Campo de oportunidades",
    fieldTitle: "Dónde emerge el valor energético, y por cuánto tiempo.",
    transversalLabel: "Factores transversales",
    transversal: [
      { title: "Finanzas", text: "Costo de capital y condiciones monetarias." },
      {
        title: "ESG / ASG",
        text: "Taxonomías, estándares de divulgación, riesgos e impactos ambientales y sociales.",
      },
    ],
    exampleEyebrow: "Un ejemplo costarricense",
    exampleTitle: "Cómo una fuerza se transmite hasta crear una hipótesis de valor.",
    exampleDescription:
      "Ejemplo de cadena de transmisión. Cada eslabón es posible, no automático: los efectos dependen del escenario y de las reglas tarifarias vigentes.",
    transmission: [
      "Menor disponibilidad hidroeléctrica",
      "Posible mayor despacho térmico y/o importación de electricidad",
      "Variación del costo de abastecimiento",
      "Traslado tarifario conforme a las reglas y rezagos aplicables",
      "Presión sobre márgenes y competitividad",
      "Nuevas hipótesis de valor: generación distribuida, almacenamiento, eficiencia y flexibilidad",
    ],
    transmissionNote:
      "No todos los escenarios producen el mismo efecto, y el traslado a tarifas no es automático: sigue las reglas y los rezagos aplicables.",
    outputsLabel: "Qué produce 3Labs",
    outputs: [
      "Hipótesis de inversión",
      "Escenarios",
      "Señales",
      "Prioridades",
      "Decisiones de preparación",
    ],
    outputsNote:
      "Una hipótesis no es un proyecto viable ni financiable. Para serlo, debe validarse en EFI y ejecutarse en una empresa.",
    efiCta: "Validar en EFI",
    efiHref: "/es/efi",
    firmCta: "Ejecutar en Empresas",
    firmHref: "/es/energia-empresa-capital",
  },
  en: {
    eyebrow: "Four forces",
    title: "Four forces change the conditions under which value is created.",
    description:
      "We read them together. Where they converge, a field of opportunities opens that has no price, contract or rule yet.",
    listLabel: "The four forces, in order",
    forces: [
      {
        code: "ΔGeo",
        title: "Geopolitics",
        text: "Energy security, fuels, supply chains, inflation and competitiveness.",
      },
      {
        code: "ΔTech",
        title: "Technology",
        text: "Learning and cost curves, semiconductors, electrification, distributed resources, storage, digitalization and new business models.",
      },
      {
        code: "ΔReg",
        title: "Regulation",
        text: "Laws, tariffs, grid access, new market agents and market structures. In Costa Rica we analyse reform scenarios for the electricity system; a bill under discussion is a scenario, not law in force.",
      },
      {
        code: "ΔClimate",
        title: "Climate change and climate variability",
        text: "The most contextually relevant force in Costa Rica. We distinguish the climate-change trend from El Niño and La Niña variability, without attributing every episode to climate change.",
        highlight: true,
      },
    ],
    highlightLabel: "Highlighted in Costa Rica",
    fieldEyebrow: "Field of opportunities",
    fieldTitle: "Where energy value emerges, and for how long.",
    transversalLabel: "Cross-cutting factors",
    transversal: [
      { title: "Finance", text: "Cost of capital and monetary conditions." },
      {
        title: "ESG",
        text: "Taxonomies, disclosure standards, environmental and social risks and impacts.",
      },
    ],
    exampleEyebrow: "A Costa Rican example",
    exampleTitle: "How one force is transmitted until it creates a value hypothesis.",
    exampleDescription:
      "An example transmission chain. Each link is possible, not automatic: the effects depend on the scenario and on the tariff rules in force.",
    transmission: [
      "Lower hydropower availability",
      "Possibly more thermal dispatch and/or electricity imports",
      "Change in the cost of supply",
      "Tariff pass-through under the applicable rules and lags",
      "Pressure on margins and competitiveness",
      "New value hypotheses: distributed generation, storage, efficiency and flexibility",
    ],
    transmissionNote:
      "Not every scenario has the same effect, and tariff pass-through is not automatic: it follows the applicable rules and lags.",
    outputsLabel: "What 3Labs produces",
    outputs: [
      "Investment hypotheses",
      "Scenarios",
      "Signals",
      "Priorities",
      "Readiness decisions",
    ],
    outputsNote:
      "A hypothesis is not a viable or financeable project. To become one, it must be validated in EFI and executed in an enterprise.",
    efiCta: "Validate in EFI",
    efiHref: "/en/efi",
    firmCta: "Execute in Enterprises",
    firmHref: "/en/enterprises",
  },
};

// Cuatro fuerzas que confluyen en un campo de oportunidades (3Labs).
export function ValueForces({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <>
      <OrbitalDivider />
      <section
        className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
        id={locale === "es" ? "fuerzas" : "forces"}
      >
        <div className="orbital-field absolute -right-24 top-16 size-96 rounded-full opacity-18" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

          <figure className="diagram-stage relative mt-12 overflow-hidden p-5 sm:p-8">
            <div className="adaptive-grid absolute inset-0 opacity-30" />
            <ol aria-label={t.listLabel} className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {t.forces.map((force, index) => (
                <li
                  className={`diagram-card flex flex-col p-5 ${force.highlight ? "border-trinomio-green/55 bg-trinomio-green/[0.06]" : ""}`}
                  key={force.code}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-[#E2E6E9]/60">0{index + 1}</span>
                    <span className="text-sm font-semibold text-trinomio-cyan">{force.code}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-snug text-white">{force.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/86">{force.text}</p>
                  {force.highlight ? (
                    <p className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-trinomio-green">
                      {t.highlightLabel}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
            <div aria-hidden="true" className="relative my-4 flex justify-center text-2xl text-trinomio-cyan">
              ↓
            </div>
            <div className="accent-callout relative border p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-trinomio-cyan">
                {t.fieldEyebrow}
              </p>
              <p className="mt-2 text-lg font-semibold text-white">{t.fieldTitle}</p>
            </div>
            <figcaption className="relative mt-6 grid gap-3 sm:grid-cols-[auto_1fr_1fr] sm:items-start">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E2E6E9]/72">
                {t.transversalLabel}
              </span>
              {t.transversal.map((item) => (
                <span className="text-sm leading-6 text-[#E2E6E9]/84" key={item.title}>
                  <span className="font-semibold text-white">{item.title}: </span>
                  {item.text}
                </span>
              ))}
            </figcaption>
          </figure>
        </div>
      </section>

      <OrbitalDivider />

      <section
        className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32"
        id={locale === "es" ? "transmision" : "transmission"}
      >
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={t.exampleEyebrow}
            title={t.exampleTitle}
            description={t.exampleDescription}
          />
          <ol className="mt-12 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
            {t.transmission.map((step, index) => (
              <li className="context-node relative border p-4" key={step}>
                <span className="text-sm text-trinomio-cyan">0{index + 1}</span>
                <p className="mt-3 text-sm leading-6 text-white">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-4xl text-sm leading-6 text-[#E2E6E9]/72">{t.transmissionNote}</p>

          <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trinomio-cyan">
                {t.outputsLabel}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {t.outputs.map((item) => (
                  <li
                    className="border border-white/12 bg-white/[0.04] px-3 py-2 text-sm text-[#E2E6E9]/90"
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-6 text-[#E2E6E9]/80">{t.outputsNote}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href={t.efiHref}>{t.efiCta} -&gt;</ButtonLink>
              <ButtonLink href={t.firmHref} variant="secondary">
                {t.firmCta} -&gt;
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
