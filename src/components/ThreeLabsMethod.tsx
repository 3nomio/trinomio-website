import { OrbitalDivider } from "@/components/OrbitalDivider";
import { SectionHeading } from "@/components/SectionHeading";
import { getGlossaryHref, getGlossaryTermByLabel } from "@/lib/glossary";
import Link from "next/link";
import type { ReactNode } from "react";

type Lab = {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: readonly string[];
  closing: string;
  panelLabel: string;
  cues?: readonly string[];
  example?: readonly string[];
};

type ThreeLabsCopy = {
  hero: { eyebrow: string; title: string; intro: string };
  method: { eyebrow: string; title: string; description: string };
  cycle: { label: string; text: string };
  loop: readonly [string, string, string];
  stepLabel: string;
  glossaryLabel?: (cue: string) => string;
  labs: readonly [Lab, Lab, Lab];
  roles: {
    eyebrow: string;
    title: string;
    items: readonly { name: string; role: string; text: string }[];
    availability: string;
    disclosure: string;
  };
  practice: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly { name: string; text: string }[];
    update: string;
  };
};

export const threeLabsCopy: Record<"es" | "en", ThreeLabsCopy> = {
  es: {
    hero: {
      eyebrow: "3Labs",
      title: "Anticipamos hacia dónde se mueve el valor.",
      intro:
        "3Labs es la capacidad de prospectiva sectorial de Trinomio. La transición abre oportunidades antes de que tengan precio, contrato o regla: leemos las fuerzas que las crean, dimensionamos sus ventanas y preparamos a las empresas para capturarlas.",
    },
    method: {
      eyebrow: "Método",
      title: "Sentir, Dimensionar y Transformar: los verbos operativos de Trinomio y de la empresa.",
      description:
        "No es una secuencia que termina. Es un ciclo: lo que aprendemos al construir vuelve al laboratorio y afina lo que sentimos después. EFI es el marco técnico-financiero que pone a prueba lo que estos verbos producen.",
    },
    cycle: { label: "Ciclo 3Labs", text: "lo aprendido vuelve al laboratorio" },
    loop: ["Energía", "Empresa", "Capital"],
    stepLabel: "Paso",
    glossaryLabel: (cue) => `Ver ${cue} en el glosario`,
    labs: [
      {
        id: "sentir",
        title: "SENTIR",
        subtitle: "Leer lo que todavía no tiene precio",
        paragraphs: [
          "Antes de que una oportunidad aparezca en un contrato o en una tarifa, ya se está formando. Se forma en proyectos de ley, en cambios tecnológicos, en el cambio climático, en la preocupación pública y en las tensiones de la geopolítica.",
          "Sentir es detectar señales y cambios incipientes a tiempo, incluidos los indicadores periféricos: los bordes del sistema donde algo empieza a moverse antes de que lo confirmen los indicadores principales.",
        ],
        closing:
          "El resultado no es una opinión: es una dirección. Sentir nos dice dónde mirar y cuándo.",
        panelLabel: "Dónde se forma una oportunidad",
        cues: [
          "proyectos de ley",
          "cambios tecnológicos",
          "cambio climático",
          "preocupación pública",
          "geopolítica",
        ],
      },
      {
        // Keeps the #efi anchor used by links across the Spanish site.
        id: "efi",
        title: "DIMENSIONAR",
        subtitle: "Darle medida a lo que se sintió",
        paragraphs: [
          "Una dirección todavía no es un negocio. Dimensionar es medir la ventana de oportunidad: sus escenarios, sus efectos económicos, su duración probable y los recursos que requiere.",
          "Dimensionar también es recombinar. A veces el valor aparece cuando unimos piezas que por separado son débiles. Un panel de instrumentos permite profundizar en cada eslabón de la cadena.",
        ],
        closing:
          "Solo avanzan hacia EFI las hipótesis cuyo valor energético puede cubrir su costo. Las demás se quedan en el laboratorio.",
        panelLabel: "Un ejemplo",
        example: [
          "El sol produce más en los años secos. El agua de una pequeña central hidroeléctrica produce más en los años lluviosos.",
          "Cada activo por separado tiene un flujo de caja que sube y baja. Juntos, sus altibajos se compensan y el flujo combinado se vuelve más estable.",
          "Un flujo más estable permite sostener más deuda con la misma seguridad. Así, los mismos activos pueden financiar más.",
        ],
      },
      {
        id: "transformar",
        title: "TRANSFORMAR",
        subtitle: "Prepararse antes de que la ventaja se agote",
        paragraphs: [
          "Transformar es actuar a tiempo: preparar capacidades y reconfigurar recursos y modelos de negocio antes de que se agote la ventaja vigente. Para eso cuentan el capital intelectual, el capital relacional y las opciones tecnológicas.",
          "Cuando una hipótesis supera la validación, formamos una Empresa Energética: una empresa energética estructurada para ser financiable, con modelo de negocio, contratos, derechos, medición y gobierno.",
        ],
        closing:
          "Cada ciclo deja aprendizaje. Ese aprendizaje regresa al laboratorio y mejora lo que sentimos y dimensionamos después.",
        panelLabel: "Qué tiene una Empresa Energética",
        cues: ["modelo de negocio", "contratos", "derechos", "medición", "gobierno"],
      },
    ],
    roles: {
      eyebrow: "Roles",
      title: "Trinomio descubre; la empresa sostiene; Aureon Nexus transfiere.",
      items: [
        {
          name: "Trinomio · 3Labs",
          role: "Descubre",
          text: "Aporta el capital intelectual —el método EFI, los modelos y la calibración por país— sin ser dueño de activos.",
        },
        {
          name: "Aureon Nexus",
          role: "Transfiere",
          text: "Forma las Empresas Energéticas, las agrupa en una cartera y las lleva al capital.",
        },
      ],
      availability:
        "El método de 3Labs se aplica en Aureon Nexus y está disponible para otros vehículos de estructuración del mercado de capitales orientados a la transición energética.",
      disclosure:
        "Declaramos nuestras relaciones de forma abierta. Trinomio asesora en el diseño de instrumentos de inversión para la transición energética, y esos instrumentos pueden invertir en empresas que Aureon Nexus forma. Ni Trinomio ni Aureon Nexus administran fondos ni actúan como fiduciarios.",
    },
    practice: {
      eyebrow: "Aplicado en estructuras reales",
      title: "El método en práctica",
      description:
        "El método no es solo una teoría: está aplicado en estructuras reales.",
      items: [
        {
          name: "Coopesantos",
          text: "Contrato de compra de energía firmado, en proceso hacia su fecha de operación comercial (COD).",
        },
        {
          name: "Nuevas Empresas Energéticas",
          text: "Hemos iniciado relaciones para formarlas y con instituciones financieras consolidadas de Costa Rica.",
        },
      ],
      update:
        "Actualizaremos esta sección a medida que cada estructura alcance su siguiente etapa.",
    },
  },
  en: {
    hero: {
      eyebrow: "3Labs",
      title: "We anticipate where value is moving.",
      intro:
        "3Labs is Trinomio's sector-foresight capability. The transition opens opportunities before they have a price, a contract or a rule: we read the forces that create them, size their windows and prepare enterprises to capture them.",
    },
    method: {
      eyebrow: "Method",
      title: "Sense, Size and Transform: the operating verbs of Trinomio and of the enterprise.",
      description:
        "It is not a sequence that ends. It is a cycle: what we learn by building returns to the laboratory and sharpens what we sense next. EFI is the technical and financial framework that tests what these verbs produce.",
    },
    cycle: { label: "3Labs cycle", text: "what we learn returns to the laboratory" },
    loop: ["Energy", "Firm", "Capital"],
    stepLabel: "Step",
    labs: [
      {
        id: "sense",
        title: "SENSE",
        subtitle: "Reading what has no price yet",
        paragraphs: [
          "Before an opportunity shows up in a contract or a tariff, it is already forming. It forms in draft laws, in technological change, in climate change, in public concern and in the pressures of geopolitics.",
          "Sensing means detecting signals and early changes in time, including peripheral indicators: the edges of the system where something starts to move before the core indicators confirm it.",
        ],
        closing:
          "The result is not an opinion: it is a direction. Sensing tells us where to look, and when.",
        panelLabel: "Where an opportunity forms",
        cues: [
          "draft laws",
          "technological change",
          "climate change",
          "public concern",
          "geopolitics",
        ],
      },
      {
        id: "size",
        title: "SIZE",
        subtitle: "Giving measure to what was sensed",
        paragraphs: [
          "A direction is not yet a business. Sizing means measuring the window of opportunity: its scenarios, its economic effects, its likely duration and the resources it requires.",
          "Sizing is also recombining. Sometimes value appears when we join pieces that are weak on their own. An instrument panel lets us go deeper into each link of the chain.",
        ],
        closing:
          "Only hypotheses whose energy value can cover their cost move on to EFI. The rest stay in the laboratory.",
        panelLabel: "An example",
        example: [
          "The sun produces more in dry years. Water in a small hydro plant produces more in wet years.",
          "On its own, each asset has a cash flow that rises and falls. Together, their ups and downs offset each other, and the combined flow becomes steadier.",
          "A steadier flow can carry more debt with the same safety. So the same assets can finance more.",
        ],
      },
      {
        id: "transform",
        title: "TRANSFORM",
        subtitle: "Preparing before the advantage runs out",
        paragraphs: [
          "Transforming means acting in time: building capabilities and reconfiguring resources and business models before the current advantage runs out. Intellectual capital, relational capital and technology options are what make that possible.",
          "When a hypothesis passes validation, we form an Energy Enterprise: an energy company structured to be financeable, with a business model, contracts, rights, measurement and governance.",
        ],
        closing:
          "Each cycle leaves learning behind. That learning returns to the laboratory and improves what we sense and size next.",
        panelLabel: "What an Energy Enterprise has",
        cues: [
          "business model",
          "contracts",
          "rights",
          "measurement",
          "governance",
        ],
      },
    ],
    roles: {
      eyebrow: "Roles",
      title: "Trinomio discovers; the enterprise sustains; Aureon Nexus transfers.",
      items: [
        {
          name: "Trinomio · 3Labs",
          role: "Discovers",
          text: "Provides the intellectual capital — the EFI method, the models and country calibration — without owning assets.",
        },
        {
          name: "Aureon Nexus",
          role: "Transfers",
          text: "Forms the Energy Enterprises, pools them into a portfolio and brings them to capital.",
        },
      ],
      availability:
        "The 3Labs method is applied in Aureon Nexus and is available to other capital-market structuring vehicles focused on the energy transition.",
      disclosure:
        "We disclose our relationships openly. Trinomio advises on the design of investment instruments for the energy transition, and those instruments may invest in firms that Aureon Nexus forms. Neither Trinomio nor Aureon Nexus manages funds or acts as a fiduciary.",
    },
    practice: {
      eyebrow: "Applied in real structures",
      title: "The method in practice",
      description:
        "The method is not only a theory: it is applied in real structures.",
      items: [
        {
          name: "Coopesantos",
          text: "Power purchase agreement signed, moving toward its commercial operation date (COD).",
        },
        {
          name: "New Energy Enterprises",
          text: "We have begun relationships to form them, and with established Costa Rican financial institutions.",
        },
      ],
      update:
        "We will update this section as each structure reaches its next stage.",
    },
  },
};

type ThreeLabsMethodProps = {
  locale: "es" | "en";
  /** Rendered under the cycle diagram, e.g. diagram navigation links. */
  afterHero?: ReactNode;
  afterDiagram?: ReactNode;
  /** Rendered at the end of the practice section, e.g. related links. */
  afterPractice?: ReactNode;
};

export function ThreeLabsMethod({
  locale,
  afterHero,
  afterDiagram,
  afterPractice,
}: ThreeLabsMethodProps) {
  const copy = threeLabsCopy[locale];
  const [energy, firm, capital] = copy.loop;

  return (
    <>
      <section className="relative overflow-hidden bg-trinomio-navy-deep px-5 py-24 text-white sm:px-8 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(23,215,255,0.16),transparent_30rem),radial-gradient(circle_at_78%_24%,rgba(96,157,255,0.2),transparent_34rem),linear-gradient(180deg,var(--navy),var(--navy-deep))]" />
        <div className="adaptive-grid absolute inset-0 opacity-45" />
        <div className="orbital-field orbital-drift absolute right-[-14rem] top-16 size-[42rem] rounded-full opacity-32" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-trinomio-green">
            {copy.hero.eyebrow}
          </p>
          <h1 className="mt-10 max-w-6xl text-[clamp(2.5rem,10.8vw,3.25rem)] font-semibold leading-[1.04] sm:text-7xl sm:leading-[1.02] lg:text-8xl">
            {copy.hero.title}
          </h1>
          <p className="mt-8 max-w-4xl text-lg leading-8 text-[#E2E6E9]/90">
            {copy.hero.intro}
          </p>
        </div>
      </section>

      {afterHero}

      <OrbitalDivider />

      <section className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32">
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            description={copy.method.description}
            eyebrow={copy.method.eyebrow}
            title={copy.method.title}
          />
          <OrbitalLabs copy={copy} />
          {afterDiagram}
          <p className="mt-10 text-center text-sm font-semibold uppercase tracking-[0.24em] text-[#E2E6E9]/82">
            {energy} <span className="text-trinomio-cyan">→</span> {firm}{" "}
            <span className="text-trinomio-cyan">←</span> {capital}
          </p>
        </div>
      </section>

      <OrbitalDivider />

      {copy.labs.map((lab, index) => (
        <LabSection copy={copy} index={index} key={lab.id} lab={lab} />
      ))}

      <OrbitalDivider />

      <section className="institutional-section relative overflow-hidden bg-trinomio-navy-elevated px-5 py-24 sm:px-8 lg:py-32">
        <div className="adaptive-grid absolute inset-0 opacity-30" />
        <div className="orbital-field absolute -right-24 top-20 size-96 rounded-full opacity-18" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading eyebrow={copy.roles.eyebrow} title={copy.roles.title} />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {copy.roles.items.map((item, index) => (
              <article
                className="diagram-card relative overflow-hidden p-6"
                key={item.name}
              >
                <div className="orbital-field absolute -right-24 -top-24 size-64 rounded-full opacity-16" />
                <p className="relative text-sm text-trinomio-cyan">
                  0{index + 1}
                </p>
                <h3 className="relative mt-6 text-3xl font-semibold text-white">
                  {item.name}
                </h3>
                <p className="relative mt-3 text-base font-semibold leading-7 text-trinomio-green">
                  {item.role}
                </p>
                <p className="relative mt-4 text-base leading-7 text-[#E2E6E9]/90">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-10 grid max-w-4xl gap-5 text-lg leading-8 text-[#E2E6E9]/90">
            <p>{copy.roles.availability}</p>
            <p className="border-l border-trinomio-green/55 pl-4 text-base leading-7 text-trinomio-cyan-soft/90">
              {copy.roles.disclosure}
            </p>
          </div>
        </div>
      </section>

      <OrbitalDivider />

      <section className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32">
        <div className="orbital-field orbital-drift absolute -right-24 -top-24 size-80 rounded-full opacity-20" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            description={copy.practice.description}
            eyebrow={copy.practice.eyebrow}
            title={copy.practice.title}
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {copy.practice.items.map((item, index) => (
              <article
                className="flow-card relative overflow-hidden border p-6 backdrop-blur"
                key={item.name}
              >
                <div className="orbital-field orbital-drift absolute -right-14 -top-14 size-36 rounded-full opacity-20" />
                <p className="relative text-sm text-trinomio-cyan">
                  0{index + 1}
                </p>
                <h3 className="relative mt-6 text-3xl font-semibold text-white">
                  {item.name}
                </h3>
                <p className="relative mt-4 text-base leading-7 text-[#E2E6E9]/90">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-base leading-7 text-[#E2E6E9]/82">
            {copy.practice.update}
          </p>
          {afterPractice}
        </div>
      </section>
    </>
  );
}

function OrbitalLabs({ copy }: { copy: ThreeLabsCopy }) {
  const cycleCallout = (size: "sm" | "lg") => (
    <>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-trinomio-cyan">
        {copy.cycle.label}
      </p>
      <p
        className={`mt-3 ${size === "lg" ? "text-2xl" : "text-xl"} font-semibold leading-tight text-white`}
      >
        {copy.cycle.text}
      </p>
    </>
  );

  return (
    <div className="mt-14">
      <div className="diagram-stage relative mx-auto p-5 md:hidden">
        <div className="adaptive-grid absolute inset-0 opacity-24" />
        <div className="relative">
          <div className="accent-callout border p-5 text-center backdrop-blur">
            {cycleCallout("sm")}
          </div>
          <div className="mx-auto my-4 h-8 w-px bg-trinomio-cyan/38" />
          <div className="grid gap-4">
            {copy.labs.map((lab, index) => (
              <a className="diagram-card block p-5" href={`#${lab.id}`} key={lab.id}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-trinomio-cyan">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {lab.title}
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2E6E9]/78">
                  {lab.subtitle}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="diagram-stage relative mx-auto hidden max-w-5xl overflow-hidden p-8 md:block lg:p-10">
        <div className="adaptive-grid absolute inset-0 opacity-30" />
        <div className="orbit-map orbital-drift pointer-events-none absolute left-1/2 top-1/2 hidden w-[min(62vw,42rem)] -translate-x-1/2 -translate-y-1/2 opacity-86 lg:block" />
        <div className="relative grid gap-6">
          <LabOrbitNode className="mx-auto max-w-xs" index={0} lab={copy.labs[0]} />

          <div className="grid gap-6 lg:grid-cols-[minmax(13rem,14rem)_minmax(16rem,1fr)_minmax(13rem,14rem)] lg:items-center">
            <LabOrbitNode index={1} lab={copy.labs[1]} />

            <div className="accent-callout relative z-10 mx-auto w-full max-w-sm border p-5 text-center backdrop-blur lg:max-w-[17rem]">
              <div className="orbital-field absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-16" />
              <div className="relative">{cycleCallout("lg")}</div>
            </div>

            <LabOrbitNode index={2} lab={copy.labs[2]} />
          </div>
        </div>
      </div>
    </div>
  );
}

function LabOrbitNode({
  className = "",
  index,
  lab,
}: {
  className?: string;
  index: number;
  lab: Lab;
}) {
  return (
    <a
      className={`diagram-card relative z-20 block min-h-44 p-5 text-center ${className}`}
      href={`#${lab.id}`}
    >
      <p className="text-xs text-trinomio-cyan">0{index + 1}</p>
      <h3 className="mt-4 text-2xl font-semibold text-white">{lab.title}</h3>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2E6E9]/78">
        {lab.subtitle}
      </p>
    </a>
  );
}

function LabSection({
  copy,
  index,
  lab,
}: {
  copy: ThreeLabsCopy;
  index: number;
  lab: Lab;
}) {
  return (
    <section
      className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
      id={lab.id}
    >
      <div className="orbital-field orbital-drift absolute right-[-10rem] top-16 size-96 rounded-full opacity-20" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trinomio-green">
            {copy.stepLabel} 0{index + 1}
          </p>
          <h2 className="mt-4 text-5xl font-semibold text-white">{lab.title}</h2>
          <p className="mt-3 text-sm uppercase tracking-[0.18em] text-trinomio-cyan">
            {lab.subtitle}
          </p>
          {lab.paragraphs.map((paragraph, paragraphIndex) => (
            <p
              className={`${paragraphIndex === 0 ? "mt-8" : "mt-5"} max-w-2xl text-xl leading-8 text-[#E2E6E9]/92`}
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}
          <p className="mt-6 max-w-2xl border-l border-trinomio-green/55 pl-4 text-base leading-7 text-trinomio-cyan-soft/90">
            {lab.closing}
          </p>
        </div>
        <div className="flow-card relative overflow-hidden border p-6">
          <div className="adaptive-grid absolute inset-0 opacity-45" />
          <div className="orbital-field orbital-drift absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-28" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-trinomio-cyan">
              {lab.panelLabel}
            </p>
            {lab.cues ? (
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {lab.cues.map((cue) => {
                  // The glossary is Spanish-only, so only Spanish cues link to it.
                  const glossaryTerm = copy.glossaryLabel
                    ? getGlossaryTermByLabel(cue)
                    : undefined;
                  const className =
                    "flow-card cta-card border px-4 py-5 text-sm font-semibold uppercase tracking-[0.12em] text-[#E2E6E9]/92";

                  return glossaryTerm && copy.glossaryLabel ? (
                    <Link
                      aria-label={copy.glossaryLabel(cue)}
                      className={className}
                      href={getGlossaryHref(glossaryTerm.slug)}
                      key={cue}
                    >
                      {cue}
                    </Link>
                  ) : (
                    <span className={className} key={cue}>
                      {cue}
                    </span>
                  );
                })}
              </div>
            ) : null}
            {lab.example ? (
              <ol className="mt-5 grid gap-3">
                {lab.example.map((step) => (
                  <li
                    className="border border-white/10 bg-white/[0.035] px-4 py-4 text-base leading-7 text-[#E2E6E9]/90"
                    key={step}
                  >
                    {step}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
