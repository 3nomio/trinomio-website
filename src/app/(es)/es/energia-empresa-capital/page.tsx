import { CapitalLayerDiagram } from "@/components/CapitalLayerDiagram";
import { DiagramNavigation, RelatedFrameworks } from "@/components/ContextualNavigation";
import { EcosystemArchitectureMap } from "@/components/EcosystemArchitectureMap";
import { FirmConversionLayer } from "@/components/FirmConversionLayer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InstitutionalTraction } from "@/components/InstitutionalTraction";
import { Logo } from "@/components/Logo";
import { OrbitalDivider } from "@/components/OrbitalDivider";
import { ProjectContinuitySection } from "@/components/ProjectContinuitySection";
import { ScrollNavigation } from "@/components/ScrollNavigation";
import { SectionHeading } from "@/components/SectionHeading";
import { TerritorialTransitionCard } from "@/components/TerritorialTransitionCard";
import { ValueLoopDiagram } from "@/components/ValueLoopDiagram";
import { getGlossaryHref, getGlossaryTermByLabel } from "@/lib/glossary";
import { frameworkLinks, primaryLoopLinks, spanishNav } from "@/lib/navigation";
import type { Metadata } from "next";
import Link from "next/link";

const valueThread = [
  {
    term: "Energía",
    verb: "Descubrimiento de Valor",
    boundary: "Frontera: el sistema",
    text: "Al liberar una restricción física del sistema energético aparece el valor económico marginal: cuánto ahorra el sistema si ese límite se relaja. Es una señal, no todavía un ingreso.",
  },
  {
    term: "Empresa",
    verb: "Evaluación del Valor",
    boundary: "Frontera: el perímetro",
    text: "La empresa aísla la parte de ese valor que puede capturarse, la mide, la verifica y la normaliza bajo un solo estándar. Así se convierte en un flujo comparable.",
  },
  {
    term: "Capital",
    verb: "Estructuración del Valor",
    boundary: "Frontera: el portafolio",
    text: "Los flujos normalizados se agrupan en vehículos estructurados e invertibles. El inversionista recibe un derecho sobre esos flujos y, a cambio, el capital llega a la empresa.",
  },
] as const;

export const metadata: Metadata = {
  title: "Empresas — Incubación de Empresas Energéticas | Trinomio",
  description:
    "Trinomio incuba Empresas Energéticas: empresas energéticas estructuradas para ser financiables, capaces de capturar y renovar el valor de la transición a lo largo del tiempo.",
};

const valueArchitectureLayers = [
  {
    title: "Greenfield opportunity",
    eyebrow: "Potencial energético",
    text: "Tierra, demanda, solar, BESS, Solar-UPS, small hydro, eficiencia, resiliencia y ventanas regulatorias.",
    terms: ["DER", "BESS", "Solar-UPS", "small hydro", "eficiencia"],
    href: "#cadena-valor",
  },
  {
    title: "Empresa Energética",
    eyebrow: "Capa Empresa",
    text: "Gobierno, contratos, medición, asignación de riesgos, EE / SPV y disciplina operativa.",
    terms: ["gobierno", "contratos", "estrategia", "medición", "riesgo"],
    href: "#empresa",
  },
  {
    title: "Brownfield asset",
    eyebrow: "Calidad de ingreso",
    text: "Función validada, excedente operativo, PPA, EaaS, TaaS, reporting y trazabilidad financiera.",
    terms: ["PPA", "EaaS", "TaaS", "desempeño", "trazabilidad"],
    href: "#empresa",
  },
  {
    title: "Escala de capital",
    eyebrow: "Bankability",
    text: "Project Finance bankability, FICR, portafolio, deuda, titularización e instrumentos programables futuros.",
    terms: ["Project Finance", "SPV", "FICR", "WACC", "DSCR"],
    href: "#capa-capital",
  },
] as const;

const firmLayers = [
  {
    label: "Capa Activo · SPV",
    title: "Protege y organiza un activo.",
    points: [
      "Un activo, un contrato, un apalancamiento definido.",
      "Su rigidez es útil para la disciplina de deuda.",
      "No está diseñado para moverse cuando la oportunidad se mueve.",
    ],
  },
  {
    label: "Capa Empresa · EE",
    title: "Organiza capacidades para capturar sucesivas oportunidades.",
    points: [
      "Reúne activos, contratos, datos, reservas, conocimiento y relaciones.",
      "Gobierno y medición que el capital puede evaluar.",
      "Capacidades dinámicas para reconfigurarse a tiempo.",
    ],
  },
] as const;

const renewalCycle = [
  { title: "Capturar", text: "Realizar el valor de la oportunidad vigente con disciplina operativa." },
  { title: "Medir", text: "Seguir el diferencial entre rentabilidad y costo de capital." },
  { title: "Preparar", text: "Validar la siguiente oportunidad en 3Labs y EFI mientras la actual aún crea valor." },
  { title: "Reconfigurar", text: "Usar reservas, conocimiento, relaciones y opciones tecnológicas para renovar la empresa." },
] as const;

const roles = [
  {
    name: "Trinomio · 3Labs",
    role: "Descubre",
    text: "Laboratorio de conocimiento, incubación y estructuración. Aporta el capital intelectual —el método EFI, los modelos y la calibración por país— sin ser dueño de activos.",
  },
  {
    name: "Aureon Nexus",
    role: "Transfiere · Plataforma empresarial (HoldCo)",
    text: "Forma las Empresas Energéticas, las agrupa en una cartera y las lleva al capital.",
  },
  {
    name: "SANSES",
    role: "Sostiene · Caso de aplicación en desarrollo",
    text: "Primer caso de aplicación del marco. Contrato de compra de energía firmado, en proceso hacia su fecha de operación comercial (COD). Informamos cada etapa cuando se verifica.",
  },
  {
    name: "FICR",
    role: "Vehículo potencial de capital institucional",
    text: "Un vehículo, no el origen del valor: el valor se crea antes, en la empresa. Lo administra una SAFI y su comité de inversión decide; Aureon Nexus puede actuar como gestor especializado, según corresponda.",
  },
] as const;

function ValueCreationArchitecture() {
  return (
    <div className="diagram-stage relative mt-14 overflow-hidden p-5 sm:p-8 lg:p-10">
      <div className="adaptive-grid absolute inset-0 opacity-30" />
      <div className="absolute inset-x-12 top-[7.5rem] hidden h-px bg-[linear-gradient(90deg,transparent,#17D7FF,#609DFF,#0BBF75,transparent)] opacity-60 lg:block" />

      <div className="relative grid gap-4 lg:grid-cols-4">
        {valueArchitectureLayers.map((layer, index) => (
          <article
            className="diagram-card group relative flex min-h-[24rem] flex-col overflow-hidden p-5 transition hover:-translate-y-0.5 hover:border-trinomio-cyan/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trinomio-cyan sm:p-6"
            key={layer.title}
          >
            <div className="orbital-field absolute -right-28 -top-28 size-64 rounded-full opacity-16 transition group-hover:opacity-28" />
            <div className="relative flex items-center justify-between">
              <span className="text-sm text-[#E2E6E9]/56">0{index + 1}</span>
              {index < valueArchitectureLayers.length - 1 ? (
                <span className="hidden text-2xl text-trinomio-cyan/70 lg:block">
                  →
                </span>
              ) : (
                <span className="h-px w-10 bg-trinomio-green" />
              )}
            </div>

            <div className="relative mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-green">
                {layer.eyebrow}
              </p>
              <h3 className="mt-4 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                {layer.title}
              </h3>
              <p className="mt-5 text-sm leading-6 text-[#E2E6E9]/86">
                {layer.text}
              </p>
            </div>

            <div className="relative mt-auto grid gap-2 pt-8">
              {layer.terms.map((term) => {
                const glossaryTerm = getGlossaryTermByLabel(term);
                const className =
                  "border border-white/10 bg-white/[0.035] px-3 py-2 text-xs font-semibold uppercase tracking-[0.09em] text-[#E2E6E9]/84";

                return glossaryTerm ? (
                  <Link
                    aria-label={`Ver ${term} en el glosario`}
                    className={`${className} transition hover:border-trinomio-cyan/55 hover:text-trinomio-cyan-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trinomio-cyan`}
                    href={getGlossaryHref(glossaryTerm.slug)}
                    key={term}
                  >
                    {term}
                  </Link>
                ) : (
                  <span className={className} key={term}>
                    {term}
                  </span>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <div className="relative mt-8 border-t border-white/10 pt-6">
        <p className="max-w-5xl text-lg leading-8 text-[#E2E6E9]/90">
          Trinomio no reemplaza Project Finance. Lo extiende hacia la
          arquitectura de mercado de capitales que requiere la transición
          energética: de bankability de proyecto a intermediación FICR,
          portafolio, instrumentos financieros y activos energéticos bancables
          a escala.
        </p>
      </div>
    </div>
  );
}

export default function EnergyFirmCapitalPage() {
  return (
    <>
      <Header navItems={spanishNav} />
      <main>
        <ScrollNavigation indexLabel="↑ Subir" menuHref="/es" menuLabel="← Volver" />
        <section className="relative overflow-hidden bg-trinomio-navy-deep px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_18%,rgba(23,215,255,0.16),transparent_30rem),radial-gradient(circle_at_78%_28%,rgba(96,157,255,0.2),transparent_34rem),linear-gradient(180deg,var(--navy),var(--navy-deep))]" />
          <div className="adaptive-grid absolute inset-0 z-0 opacity-50" />
          <div className="orbital-field orbital-drift absolute right-[-14rem] top-16 z-0 size-[42rem] rounded-full opacity-32" />
          <div className="animated-flow-line absolute inset-x-0 bottom-12 z-0" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <Logo
              className="mb-12 rounded-full bg-white/[0.035] p-2 ring-1 ring-white/10"
              imageClassName="h-14 w-auto sm:h-16"
              priority
            />
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-trinomio-green">
              Empresas · Energía → Empresa ← Capital
            </p>
            <h1 className="mt-10 max-w-6xl text-[clamp(2.5rem,10.8vw,3.25rem)] font-semibold leading-[1.04] sm:text-7xl sm:leading-[1.02] lg:text-8xl">
              Incubamos empresas para capturar el valor de hoy y del futuro.
            </h1>
            <p className="mt-8 max-w-4xl text-xl leading-8 text-[#E2E6E9]/92">
              La Empresa Energética (EE) es una empresa energética
              estructurada para ser financiable. No es solo un proyecto: reúne
              activos, contratos, datos, reservas, conocimiento, relaciones y
              capacidades dinámicas para aprovechar sucesivas oportunidades.
            </p>
            <p className="mt-7 max-w-4xl text-lg leading-8 text-[#E2E6E9]/90">
              La transición energética no se financia únicamente con activos ni
              con kWh. Se financia cuando la Capa Empresa traduce funciones
              energéticas y disciplina de capital en contratos, gobierno,
              información, Project Finance y vehículos de mercado.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="capa-empresa"
        >
          <div className="orbital-field absolute -right-28 top-16 size-80 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Activo y empresa"
              title="El SPV protege un activo. La empresa captura sucesivas oportunidades."
              description="Ambos son necesarios. El vehículo de proyecto aporta disciplina de crédito; la capa empresa aporta la capacidad de adaptarse cuando el valor se mueve."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {firmLayers.map((item, index) => (
                <article
                  className={`flow-card border p-6 ${index === 1 ? "border-trinomio-cyan/35 bg-white/[0.06]" : "border-white/12 bg-white/[0.035]"}`}
                  key={item.label}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-cyan">
                    {item.label}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight text-white">
                    {item.title}
                  </h3>
                  <ul className="mt-5 grid gap-2">
                    {item.points.map((point) => (
                      <li className="text-sm leading-6 text-[#E2E6E9]/88" key={point}>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32"
          id="renovacion"
        >
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Ciclo de renovación"
              title="Renovar antes de que la rentabilidad converja al costo de capital."
              description="Toda ventaja se erosiona: la competencia y la madurez de los activos acercan la rentabilidad al costo de capital. Una empresa adaptativa prepara la siguiente oportunidad mientras la actual todavía crea valor."
            />
            <ol className="mt-12 grid gap-4 md:grid-cols-4">
              {renewalCycle.map((step, index) => (
                <li className="context-node border p-5" key={step.title}>
                  <span className="text-sm text-trinomio-cyan">0{index + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/86">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="accent-callout mt-8 border p-5 text-sm leading-6 text-[#E2E6E9]/90">
              No prometemos crecimiento automático. La empresa se renueva
              cuando existen oportunidades justificadas, y cada decisión se mide
              por su valor incremental y con disciplina de capital.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="roles"
        >
          <div className="orbital-field absolute -left-24 top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Roles"
              title="Quién hace qué."
              description="Trinomio descubre; la empresa sostiene; Aureon Nexus transfiere. Cada actor tiene un rol distinto, y lo declaramos de forma abierta."
            />
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {roles.map((item) => (
                <li className="diagram-card p-6" key={item.name}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-green">
                    {item.role}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{item.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-4xl text-sm leading-6 text-[#E2E6E9]/72">
              Ni Trinomio ni Aureon Nexus administran fondos ni actúan como
              fiduciarios. Este contenido no constituye una oferta ni una
              solicitud de inversión.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy-elevated px-5 py-24 sm:px-8 lg:py-32"
          id="hilo-del-valor"
        >
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="El hilo del valor"
              title="Un marco para conectar la energía con el capital"
              description="Liberar las restricciones físicas del sistema energético revela el valor económico marginal; la empresa aísla la parte capturable y la normaliza bajo un solo estándar; y ese valor se transfiere a vehículos estructurados e invertibles, a cambio del capital que llega a la empresa."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {valueThread.map((step) => (
                <article
                  className="flow-card relative overflow-hidden border border-white/12 bg-trinomio-navy-glass p-6 backdrop-blur"
                  key={step.term}
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-trinomio-cyan">{step.term}</p>
                  <h2 className="mt-6 text-3xl font-semibold text-white">{step.verb}</h2>
                  <p className="mt-2 text-sm text-trinomio-green">{step.boundary}</p>
                  <p className="mt-4 text-base leading-7 text-[#E2E6E9]/90">{step.text}</p>
                </article>
              ))}
            </div>
            <p className="accent-callout mt-10 border p-5 text-lg leading-8 text-white">
              Este es el marco EFI (Energy Finance Integration): el mismo valor recorre los tres términos de la tesis.
              Nace como valor marginal en el sistema energético, se vuelve un flujo normalizado en la empresa y
              termina como un activo que el mercado de capitales puede comprar.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="capa-capital"
        >
          <div className="orbital-field absolute -right-28 top-16 size-80 rounded-full opacity-18" />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1fr]">
            <SectionHeading
              eyebrow="Cadena de valor"
              title="Oportunidad greenfield → Empresa Energética → Activo brownfield → Mercados de capital"
              description="El valor comercial aparece cuando una función energética deja de ser una oportunidad aislada y entra en una arquitectura con gobierno, contratos, información verificable, Project Finance y disciplina de mercado de capitales."
            />
            <div className="diagram-stage relative overflow-hidden p-6">
              <div className="conversion-rail absolute left-[10%] right-[10%] top-1/2 hidden sm:block" />
              <div className="relative grid gap-4 md:grid-cols-2">
                {[
                  "Tierra, carga o recurso energético",
                  "EE / SPV, contratos y gobierno",
                  "Brownfield techno-economic asset",
                  "Project Finance y mercados de capital",
                ].map((item, index) => (
                  <div
                    className="diagram-card min-h-44 p-5"
                    key={item}
                  >
                    <p className="text-sm text-trinomio-cyan">0{index + 1}</p>
                    <p className="mt-8 text-2xl font-semibold leading-tight text-white">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <DiagramNavigation links={frameworkLinks.doctrine} />
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy-elevated px-5 py-24 sm:px-8 lg:py-32"
          id="mercados-de-capital"
        >
          <div className="adaptive-grid absolute inset-0 opacity-30" />
          <div className="orbital-field orbital-drift absolute -left-24 top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Capa Capital"
              title="La capa de capital: más que un fondo"
              description="El capital no llega por una sola vía ni se queda para siempre. Entra, se mantiene, se realiza y vuelve a trabajar."
            />
            <CapitalLayerDiagram />
            <p className="mt-10 max-w-4xl text-sm leading-6 text-[#E2E6E9]/70">
              Estructuras sujetas al marco legal y regulatorio aplicable. Este
              contenido no constituye una oferta ni una solicitud de inversión.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32"
          id="cadena-valor"
        >
          <div className="adaptive-grid absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Arquitectura de Creación de Valor"
              title="Solar es el primer caso. La plataforma es más amplia."
              description="Trinomio estructura funciones energéticas financiables: solar, BESS, DERs, Solar-UPS, small hydro, autoconsumo, exceso a red, eficiencia, demanda gestionable y futuras estructuras de mercado."
            />
            <ValueCreationArchitecture />
            <DiagramNavigation links={frameworkLinks.proof} />
          </div>
        </section>

        <OrbitalDivider />

        <FirmConversionLayer />

        <OrbitalDivider />

        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="arquitectura-ee"
        >
          <div className="orbital-field absolute -right-24 top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Arquitectura operativa"
              title="La arquitectura operativa detrás del modelo"
              description="Project Finance, HoldCo, Empresas Energéticas y SPVs siguen siendo relevantes: son la primera capa de bankability que ordena propiedad, contratos, riesgo, DSCR, CAFDS, seguridad y captura de flujo antes de escalar hacia portafolio."
            />
            <EcosystemArchitectureMap />
            <DiagramNavigation links={frameworkLinks.proof} />
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="empresa"
        >
          <div className="orbital-field absolute left-[-10rem] top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Para desarrolladores, generadores y propietarios"
              title="La oportunidad energética conserva su origen económico, pero gana forma institucional."
              description="La EE agrega gobierno, contratos, reporting y rutas de capital sobre el proyecto; no sustituye el SPV ni borra la lógica de Project Finance. La vuelve legible para bancos, gestores regulados, FICR, inversionistas y aliados estratégicos."
            />
            <ProjectContinuitySection />
            <RelatedFrameworks links={frameworkLinks.proof} />
          </div>
        </section>

        <OrbitalDivider />

        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy-elevated px-5 py-24 sm:px-8 lg:py-32"
          id="sanses-ee"
        >
          <div className="orbital-field absolute -right-24 top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Tracción institucional"
              title="La tesis ya opera en estructuras concretas."
              description="EE#1 comienza con solar porque es el primer caso estructurado bajo la regulación actual BTM. BTM es el punto de acción actual, no la frontera permanente: la tesis está diseñada para DERs, BESS, VPPs, community energy, small hydro, Solar-UPS, eficiencia y futuras estructuras de mercado."
            />
            <InstitutionalTraction />
            <RelatedFrameworks links={frameworkLinks.proof} />
          </div>
        </section>

        <OrbitalDivider />

        <section className="institutional-section relative overflow-hidden bg-trinomio-navy-elevated px-5 py-24 sm:px-8 lg:py-32">
          <div className="orbital-field absolute -right-24 -top-24 size-80 rounded-full opacity-20" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Creación de Valor"
              title="De infraestructura dispersa a Empresa Energética."
            />
            <TerritorialTransitionCard />
            <RelatedFrameworks links={frameworkLinks.transition} />
          </div>
        </section>

        <OrbitalDivider />

        <section className="institutional-section relative overflow-hidden bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32">
          <div className="orbital-field absolute right-[-10rem] top-16 size-96 rounded-full opacity-22" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="3Labs · EFI · Empresas"
              title="Anticipar, demostrar y capturar forman un mismo ciclo."
              description="3Labs anticipa hacia dónde se mueve el valor; EFI lo demuestra y lo estructura; la empresa lo captura, y sus resultados vuelven al laboratorio."
            />
            <ValueLoopDiagram />
            <DiagramNavigation links={frameworkLinks.labs} />
          </div>
        </section>

        <section className="relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32">
          <div className="orbital-field orbital-drift absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-24" />
          <div className="relative mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-semibold leading-tight text-white sm:text-6xl">
              Project Finance puede hacer bancable un activo. Trinomio ayuda a
              convertir ese activo en parte de una clase financiable para
              bancos, gestores regulados, FICR, inversionistas y mercados de capital.
            </h2>
            <RelatedFrameworks links={primaryLoopLinks} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
