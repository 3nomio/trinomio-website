import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { OrbitalDivider } from "@/components/OrbitalDivider";
import { SectionHeading } from "@/components/SectionHeading";

const boundaries = [
  {
    code: "D1",
    name: "Discover · Descubrir",
    boundary: "Sistema",
    text: "Dónde y cuándo existe valor en el sistema energético.",
  },
  {
    code: "D2",
    name: "Separate · Evaluar, separar y normalizar",
    boundary: "Perímetro",
    text: "Qué parte de ese valor captura la empresa, medida a un estándar común.",
  },
  {
    code: "D3",
    name: "Transfer · Estructurar y transferir",
    boundary: "Portafolio",
    text: "Cómo se agrupa y se entrega a quien mejor puede financiarlo.",
  },
] as const;

const d1 = [
  "Identificamos las restricciones que limitan el sistema energético y el valor marginal de relajarlas, mediante modelos de optimización y análisis de escenarios.",
  "Evaluamos alternativas tecnológicas, costos evitados y señales por lugar y por momento, y las traducimos bajo las tarifas reales.",
  "Comparamos las condiciones presentes con escenarios futuros plausibles provenientes de 3Labs.",
] as const;

const d2 = [
  {
    title: "Evaluar dentro de la empresa",
    text: "Flujos incrementales, liquidez, solvencia, riesgos financieros y no financieros, materialidad financiera y materialidad de impactos ambientales y sociales.",
  },
  {
    title: "Delimitar el perímetro",
    text: "Declaramos dónde se mide. Si varios recursos interactúan, evaluamos la configuración conjunta y evitamos la doble contabilización.",
  },
  {
    title: "Medir y verificar",
    text: "Frente a líneas base declaradas, ajustando las condiciones relevantes, identificando la incertidumbre y documentando la trazabilidad, durante toda la vida de la inversión.",
  },
] as const;

const normalization = [
  "No homogeneizamos tecnologías: homogeneizamos criterios, unidades comparables y calidad de evidencia.",
  "Distinguimos energía eléctrica, energía térmica, potencia y flexibilidad, flujos monetarios y resultados ambientales. No sumamos magnitudes incompatibles.",
  "Estandarizamos la información contractual, financiera y no financiera para agregar activos heterogéneos en carteras comparables, sin ocultar sus diferencias de riesgo.",
] as const;

const d3 = [
  "Convertimos la información acumulada en arquitectura contractual, financiera e institucional.",
  "Agregamos activos y evidencias; asignamos y mitigamos riesgos; evaluamos correlación y concentración.",
  "Diseñamos flujos de pago, garantías, reservas, covenants y coberturas según el instrumento y los riesgos.",
  "Evaluamos capacidad de servicio de deuda, contrapartes, permisos, gobernanza, riesgos físicos y de transición, impactos ambientales y sociales y requisitos prudenciales.",
  "Consideramos crédito, bonos, titularización o fondos según corresponda, alineando cada estructura al perfil de riesgo-rendimiento y al mandato de sostenibilidad del financiador.",
] as const;

const rules = [
  {
    title: "Puerta de admisión",
    text: "Antes de cualquier valoración detallada: legalidad, elegibilidad, aceptabilidad y criterios de sostenibilidad.",
  },
  {
    title: "Evidencia antes de la etiqueta",
    text: "El alineamiento se completa y se verifica antes de afirmar una etiqueta verde.",
  },
  {
    title: "Hilo de trazabilidad",
    text: "Lo que se mide al inicio acompaña al activo durante todo el ciclo, hasta el financiador.",
  },
  {
    title: "La agregación no genera energía",
    text: "Puede mejorar la diversificación y la eficiencia financiera. No crea energía adicional.",
  },
] as const;

function DimensionHeader({ code, title }: { code: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="text-3xl font-semibold text-trinomio-cyan sm:text-4xl">
        {code}
      </span>
      <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

// Marco institucional EFI (D1–D3). Español; la versión inglesa sigue en EfiSolution.
export function EfiFramework() {
  return (
    <>
      <section className="relative overflow-hidden bg-trinomio-navy-deep px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,rgba(23,215,255,0.16),transparent_30rem),radial-gradient(circle_at_80%_28%,rgba(63,224,131,0.11),transparent_30rem),linear-gradient(180deg,var(--navy),var(--navy-deep))]" />
        <div className="adaptive-grid absolute inset-0 opacity-38" />
        <div className="relative mx-auto max-w-7xl">
          <Logo
            className="mb-12 rounded-full bg-white/[0.035] p-2 ring-1 ring-white/10"
            href="/es"
            imageClassName="h-14 w-auto sm:h-16"
            priority
          />
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-trinomio-green">
            EFI — Energy Finance Integration
          </p>
          <h1 className="mt-10 max-w-6xl text-[clamp(2.3rem,9vw,3.25rem)] font-semibold leading-[1.05] sm:text-6xl sm:leading-[1.03] lg:text-7xl">
            Del valor energético al capital sostenible.
          </h1>
          <p className="mt-8 max-w-4xl text-xl leading-8 text-[#E2E6E9]/92">
            EFI transforma oportunidades energéticas en activos y carteras
            evaluables, comparables y estructurables para el capital. Es un
            marco de integración, no un índice.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#dimensiones">Ver las tres dimensiones</ButtonLink>
            <ButtonLink href="#aplicacion" variant="secondary">
              EFI aplicado a distribuidoras
            </ButtonLink>
          </div>
        </div>
      </section>

      <OrbitalDivider />

      <section
        className="institutional-section scroll-mt-24 bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
        id="dimensiones"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Tres dimensiones, tres fronteras"
            title="Descubrir en el sistema. Medir y financiar en el perímetro. Agrupar y transferir en el portafolio."
            description="Cada dimensión trabaja sobre una frontera de medición declarada. Una puerta de admisión va primero; la trazabilidad recorre todo el ciclo."
          />
          <figure className="diagram-stage relative mt-12 overflow-hidden p-5 sm:p-8">
            <div className="adaptive-grid absolute inset-0 opacity-30" />
            <p className="relative border border-dashed border-white/25 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#E2E6E9]/80">
              Puerta de admisión: legalidad · elegibilidad · aceptabilidad · sostenibilidad
            </p>
            <ol className="relative mt-4 grid gap-4 md:grid-cols-3">
              {boundaries.map((item, index) => (
                <li className="diagram-card relative p-5" key={item.code}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-green">
                    Frontera: {item.boundary}
                  </p>
                  <p className="mt-4 text-2xl font-semibold text-trinomio-cyan">
                    {item.code}
                  </p>
                  <p className="mt-1 text-lg font-semibold leading-snug text-white">
                    {item.name}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/86">
                    {item.text}
                  </p>
                  {index < boundaries.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-trinomio-cyan md:block"
                    >
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
            <p className="relative mt-4 border-t border-trinomio-cyan/35 pt-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-cyan">
              Hilo de trazabilidad durante toda la vida de la inversión
            </p>
            <figcaption className="relative mt-5 text-sm leading-6 text-[#E2E6E9]/72">
              Sistema → perímetro → portafolio. La gestión energética (EMS) es
              una capa operativa que habilita la interfaz entre D2 y D3; no es
              una cuarta dimensión.
            </figcaption>
          </figure>
        </div>
      </section>

      <OrbitalDivider />

      <section
        className="institutional-section scroll-mt-24 bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32"
        id="d1"
      >
        <div className="mx-auto max-w-7xl">
          <DimensionHeader code="D1" title="Descubrir: dónde y cuándo existe valor." />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {d1.map((text) => (
              <li className="context-node border p-5 text-sm leading-6 text-[#E2E6E9]/88" key={text}>
                {text}
              </li>
            ))}
          </ul>
          <div className="accent-callout mt-8 grid gap-6 border p-6 md:grid-cols-[auto_1fr] md:items-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-trinomio-cyan">
              Índice EFI = MEV / LCOE
            </p>
            <p className="text-sm leading-6 text-[#E2E6E9]/90">
              El índice compara el valor energético marginal (MEV) con el costo
              nivelado de la energía (LCOE). Es un diagnóstico: orienta. La
              decisión corresponde al valor presente neto incremental del
              portafolio, ajustado por riesgo.
            </p>
          </div>
          <p className="mt-6 text-sm leading-6 text-[#E2E6E9]/78">
            <span className="font-semibold text-white">Resultado: </span>
            oportunidades y evidencia de valor incremental. No es una
            aprobación de crédito.
          </p>
        </div>
      </section>

      <OrbitalDivider />

      <section
        className="institutional-section scroll-mt-24 bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
        id="d2"
      >
        <div className="mx-auto max-w-7xl">
          <DimensionHeader code="D2" title="Evaluar, separar y normalizar." />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {d2.map((item) => (
              <li className="context-node border p-5" key={item.title}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
              </li>
            ))}
          </ul>

          <div className="diagram-stage relative mt-10 overflow-hidden border-trinomio-green/45 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trinomio-green">
              El corazón de D2
            </p>
            <p className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">
              La normalización conecta la infraestructura energética distribuida
              con las finanzas verdes institucionales.
            </p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {normalization.map((text) => (
                <li className="text-sm leading-6 text-[#E2E6E9]/88" key={text}>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="flow-card border border-white/12 bg-white/[0.035] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-cyan">
                Un precedente institucional
              </p>
              <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/88">
                España reconoce ahorros de energía verificados mediante sus
                certificados de ahorro energético (CAE, conocidos como
                certificados blancos). Es una referencia de cómo se normaliza un
                ahorro: línea base, frontera, método y verificación
                independiente. Un certificado de ahorro no es un crédito de
                carbono ni un flujo de caja.
              </p>
            </article>
            <article className="flow-card border border-white/12 bg-white/[0.035] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-cyan">
                La referencia local
              </p>
              <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/88">
                La Taxonomía de Finanzas Sostenibles de Costa Rica orienta la
                evaluación: criterios técnicos de cada actividad, contribución
                sustancial, no causar daño significativo y salvaguardas
                aplicables. Ser elegible no es lo mismo que demostrar
                alineamiento, y una evaluación de doble materialidad no equivale
                por sí sola a una certificación taxonómica.
              </p>
            </article>
          </div>
          <p className="mt-6 text-sm leading-6 text-[#E2E6E9]/72">
            Trinomio trabaja en un protocolo de medición y verificación
            inspirado en los principios IPMVP. Es una propuesta en desarrollo,
            no una norma certificada.
          </p>
        </div>
      </section>

      <OrbitalDivider />

      <section
        className="institutional-section scroll-mt-24 bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32"
        id="d3"
      >
        <div className="mx-auto max-w-7xl">
          <DimensionHeader code="D3" title="Estructurar y transferir." />
          <div className="accent-callout mt-10 border p-6">
            <p className="text-2xl font-semibold leading-snug text-white sm:text-3xl">
              La viabilidad no garantiza la bancabilidad. La bancabilidad se
              construye.
            </p>
            <p className="mt-3 text-base leading-7 text-[#E2E6E9]/88">
              Tampoco la bancabilidad garantiza la elegibilidad verde.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {d3.map((text, index) => (
              <li className="context-node border p-5" key={text}>
                <span className="text-sm text-trinomio-cyan">0{index + 1}</span>
                <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/88">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-4xl text-sm leading-6 text-[#E2E6E9]/72">
            La medición, el monitoreo y la divulgación continúan durante la
            vida de la inversión. EFI no garantiza la aprobación de un
            financiamiento, una reducción del costo de capital ni el acceso al
            capital: prepara los activos para que los financiadores puedan
            evaluarlos.
          </p>
        </div>
      </section>

      <OrbitalDivider />

      <section
        className="institutional-section scroll-mt-24 bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
        id="reglas"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Reglas transversales"
            title="Cuatro reglas que recorren las tres dimensiones."
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {rules.map((item) => (
              <li className="diagram-card p-5" key={item.title}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <p className="text-base leading-7 text-[#E2E6E9]/90">
              <span className="font-semibold text-white">Salida de EFI: </span>
              activos o portafolios preparados para la evaluación y eventual
              aprobación de los financiadores, con documentación financiera y
              no financiera verificable.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/es/3labs">De dónde vienen las hipótesis</ButtonLink>
              <ButtonLink href="/es/energia-empresa-capital" variant="secondary">
                Quién captura el valor
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
