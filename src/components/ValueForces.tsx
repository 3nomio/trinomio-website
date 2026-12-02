import { ButtonLink } from "@/components/ButtonLink";
import { OrbitalDivider } from "@/components/OrbitalDivider";
import { SectionHeading } from "@/components/SectionHeading";

const forces = [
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
] as const;

const transversal = [
  {
    title: "Finanzas",
    text: "Costo de capital y condiciones monetarias.",
  },
  {
    title: "ESG / ASG",
    text: "Taxonomías, estándares de divulgación, riesgos e impactos ambientales y sociales.",
  },
] as const;

const transmission = [
  "Menor disponibilidad hidroeléctrica",
  "Posible mayor despacho térmico y/o importación de electricidad",
  "Variación del costo de abastecimiento",
  "Traslado tarifario conforme a las reglas y rezagos aplicables",
  "Presión sobre márgenes y competitividad",
  "Nuevas hipótesis de valor: generación distribuida, almacenamiento, eficiencia y flexibilidad",
] as const;

const outputs = [
  "Hipótesis de inversión",
  "Escenarios",
  "Señales",
  "Prioridades",
  "Decisiones de preparación",
] as const;

// Cuatro fuerzas que confluyen en un campo de oportunidades (3Labs, ES).
export function ValueForces() {
  return (
    <>
      <OrbitalDivider />
      <section
        className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
        id="fuerzas"
      >
        <div className="orbital-field absolute -right-24 top-16 size-96 rounded-full opacity-18" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Cuatro fuerzas"
            title="Cuatro fuerzas cambian las condiciones bajo las cuales se crea valor."
            description="Las leemos en conjunto. Donde confluyen se abre un campo de oportunidades, que todavía no tiene precio, contrato ni regla."
          />

          <figure className="diagram-stage relative mt-12 overflow-hidden p-5 sm:p-8">
            <div className="adaptive-grid absolute inset-0 opacity-30" />
            <ol
              aria-label="Las cuatro fuerzas, en orden"
              className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4"
            >
              {forces.map((force, index) => (
                <li
                  className={`diagram-card flex flex-col p-5 ${"highlight" in force ? "border-trinomio-green/55 bg-trinomio-green/[0.06]" : ""}`}
                  key={force.code}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-[#E2E6E9]/60">0{index + 1}</span>
                    <span className="text-sm font-semibold text-trinomio-cyan">
                      {force.code}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-snug text-white">
                    {force.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/86">
                    {force.text}
                  </p>
                  {"highlight" in force ? (
                    <p className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-trinomio-green">
                      Destacada en Costa Rica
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
                Campo de oportunidades
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Dónde emerge el valor energético, y por cuánto tiempo.
              </p>
            </div>
            <figcaption className="relative mt-6 grid gap-3 sm:grid-cols-[auto_1fr_1fr] sm:items-start">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E2E6E9]/72">
                Factores transversales
              </span>
              {transversal.map((item) => (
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
        id="transmision"
      >
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Un ejemplo costarricense"
            title="Cómo una fuerza se transmite hasta crear una hipótesis de valor."
            description="Ejemplo de cadena de transmisión. Cada eslabón es posible, no automático: los efectos dependen del escenario y de las reglas tarifarias vigentes."
          />
          <ol className="mt-12 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
            {transmission.map((step, index) => (
              <li className="context-node relative border p-4" key={step}>
                <span className="text-sm text-trinomio-cyan">0{index + 1}</span>
                <p className="mt-3 text-sm leading-6 text-white">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-4xl text-sm leading-6 text-[#E2E6E9]/72">
            No todos los escenarios producen el mismo efecto, y el traslado a
            tarifas no es automático: sigue las reglas y los rezagos aplicables.
          </p>

          <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trinomio-cyan">
                Qué produce 3Labs
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {outputs.map((item) => (
                  <li
                    className="border border-white/12 bg-white/[0.04] px-3 py-2 text-sm text-[#E2E6E9]/90"
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-6 text-[#E2E6E9]/80">
                Una hipótesis no es un proyecto viable ni financiable. Para
                serlo, debe validarse en EFI y ejecutarse en una empresa.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href="/es/efi">Validar en EFI -&gt;</ButtonLink>
              <ButtonLink href="/es/energia-empresa-capital" variant="secondary">
                Ejecutar en Empresas -&gt;
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
