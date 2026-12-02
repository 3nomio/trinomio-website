import { ButtonLink } from "@/components/ButtonLink";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InstitutionalTraction } from "@/components/InstitutionalTraction";
import { OrbitalDivider } from "@/components/OrbitalDivider";
import { SectionHeading } from "@/components/SectionHeading";
import { ValueLoopDiagram } from "@/components/ValueLoopDiagram";
import { capabilities, interlocutors } from "@/lib/content";
import { getSpanishInsights } from "@/lib/insights";
import { spanishNav } from "@/lib/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trinomio | Energía → Empresa ← Capital",
  description:
    "El valor se mueve. Trinomio anticipa las fuerzas que transforman la economía, descubre dónde emerge el valor energético y estructura empresas capaces de capturarlo, facilitando su acceso al capital sostenible.",
};

const firmContrast = [
  {
    label: "Activo individual",
    title: "Protege y organiza un activo.",
    text: "El vehículo de proyecto (SPV) ordena un activo, un contrato y su deuda. Esa rigidez es útil para la disciplina de crédito, pero no se adapta cuando la oportunidad se mueve.",
  },
  {
    label: "Empresa adaptativa",
    title: "Reúne capacidades para capturar sucesivas oportunidades.",
    text: "La Empresa Energética reúne activos, contratos, datos, reservas, conocimiento y relaciones. Puede reconfigurarse antes de que la ventaja vigente se agote, siempre que cada decisión cree valor incremental.",
  },
] as const;

export default function SpanishHome() {
  const recentInsights = getSpanishInsights().slice(0, 3);

  return (
    <>
      <Header navItems={spanishNav} />
      <main>
        {/* 1. Tesis y propuesta de valor */}
        <Hero />

        {/* 2. Contexto breve */}
        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-28"
          id="contexto"
        >
          <div className="orbital-field absolute -right-28 top-16 size-80 rounded-full opacity-18" />
          <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <SectionHeading
              eyebrow="Transición"
              title="La transición no es un destino fijo. Es un movimiento continuo del valor."
              description="Tecnología, geopolítica, regulación y clima cambian las condiciones bajo las cuales se crea valor. Lo que hoy es rentable puede dejar de serlo, y nuevas oportunidades aparecen antes de tener precio. Las empresas deben poder adaptarse para capturarlas."
            />
            <div>
              <ButtonLink href="/es/transicion" variant="secondary">
                Por qué está cambiando la economía -&gt;
              </ButtonLink>
            </div>
          </div>
        </section>

        <OrbitalDivider />

        {/* 3. Tres capacidades de igual jerarquía */}
        <section
          className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32"
          id="capacidades"
        >
          <div className="orbital-field absolute left-[-10rem] top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Tres capacidades complementarias"
              title="Anticipar. Demostrar y estructurar. Capturar."
              description="3Labs anticipa hacia dónde se mueve el valor; EFI lo demuestra y lo estructura; las Empresas Energéticas lo capturan y lo renuevan a lo largo del tiempo."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {capabilities.map((item) => (
                <article
                  className="diagram-card flex flex-col p-6"
                  key={item.name}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-green">
                    {item.verb}
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-trinomio-cyan">
                    {item.question}
                  </p>
                  <p className="mt-5 text-sm leading-6 text-[#E2E6E9]/88">
                    {item.text}
                  </p>
                  <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-[#E2E6E9]/78">
                    <span className="font-semibold text-white">Resultado: </span>
                    {item.result}
                  </p>
                  <div className="mt-auto pt-6">
                    <ButtonLink href={item.href} variant="secondary">
                      {item.cta} -&gt;
                    </ButtonLink>
                  </div>
                </article>
              ))}
            </div>
            <ValueLoopDiagram caption="La relación es iterativa. La prospectiva genera hipótesis y escenarios; EFI los pone a prueba; las decisiones se convierten en estructuras empresariales, y sus resultados alimentan una nueva prospectiva." />
          </div>
        </section>

        <OrbitalDivider />

        {/* 4. La empresa como centro */}
        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="empresa"
        >
          <div className="orbital-field absolute -right-24 top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="La empresa como centro"
              title="El capital no llega a la energía directamente. Llega a una empresa preparada para recibirlo."
              description="La empresa es la unidad que traduce la física de la energía en flujos, contratos y gobierno que el capital puede evaluar."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {firmContrast.map((item, index) => (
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
                  <p className="mt-4 text-sm leading-6 text-[#E2E6E9]/88">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
            <p className="accent-callout mt-8 border p-5 text-sm leading-6 text-[#E2E6E9]/90">
              Trinomio descubre; la empresa sostiene; Aureon Nexus transfiere.
              Trinomio aporta el capital intelectual —el método EFI, los modelos
              y la calibración por país— sin ser dueño de activos. La Empresa
              Energética, como SANSES, captura y sostiene el valor como un flujo
              medido. Aureon Nexus forma esas empresas, las agrupa en una
              cartera y las lleva al capital.
            </p>
            <div className="mt-8">
              <ButtonLink href="/es/energia-empresa-capital">
                Cómo incubamos empresas -&gt;
              </ButtonLink>
            </div>
          </div>
        </section>

        <OrbitalDivider />

        {/* 5. De la tesis a la realidad */}
        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy-elevated px-5 py-24 sm:px-8 lg:py-32"
          id="casos"
        >
          <div className="orbital-field absolute -right-24 top-16 size-80 rounded-full opacity-20" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="De la tesis a la realidad"
              title="Iniciativas en curso, con su estado verificable."
              description="Presentamos solo hechos y etapas comprobadas. Cada iniciativa se actualiza cuando alcanza su siguiente etapa."
            />
            <InstitutionalTraction />
          </div>
        </section>

        <OrbitalDivider />

        {/* 6. Últimos Insights */}
        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="insights"
        >
          <div className="orbital-field absolute -right-24 -top-24 size-80 rounded-full opacity-20" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Insights"
              title="Lo que estamos observando y aprendiendo."
              description="Análisis sobre prospectiva sectorial, inteligencia energética y financiera y transformación empresarial."
            />
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {recentInsights.map((insight, index) => (
                <Link
                  className="diagram-card group relative flex min-h-[28rem] overflow-hidden border border-white/12 bg-white/[0.04] p-6 text-white transition hover:-translate-y-1 hover:border-trinomio-green/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trinomio-cyan"
                  href={`/es/insights/${insight.slug}`}
                  key={insight.slug}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-36 border-b border-white/10 bg-cover bg-center opacity-70 mix-blend-screen transition duration-300 group-hover:scale-[1.02] group-hover:opacity-90"
                    style={{ backgroundImage: `url(${insight.coverImage})` }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,17,38,0.08),rgba(3,17,38,0.92)_38%,rgba(4,25,56,0.98))]" />
                  <div className="relative flex min-h-full flex-col justify-between">
                    <div>
                      <div className="mb-24 flex items-start justify-between gap-5">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-cyan">
                            {insight.category}
                          </p>
                          <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#E2E6E9]/62">
                            {insight.readingTime} min
                          </p>
                        </div>
                        <span className="text-sm text-[#E2E6E9]/56">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="text-2xl font-semibold leading-tight">
                        {insight.title}
                      </h3>
                      <p className="mt-5 line-clamp-3 text-sm leading-6 text-[#E2E6E9]/78">
                        {insight.excerpt}
                      </p>
                    </div>
                    <span className="mt-10 text-sm font-semibold text-trinomio-green transition group-hover:text-white">
                      Leer insight
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href="/es/insights" variant="secondary">
                Ver todos los artículos -&gt;
              </ButtonLink>
            </div>
          </div>
        </section>

        <OrbitalDivider />

        {/* 7. Invitación a conversar */}
        <section
          className="relative overflow-hidden bg-trinomio-navy-deep px-5 py-20 sm:px-8 lg:py-28"
          id="contacto"
        >
          <div className="accent-callout relative mx-auto max-w-7xl border p-8">
            <SectionHeading
              eyebrow="Contacto"
              title="Conversemos sobre cómo preparar su organización para las próximas oportunidades de la transición energética."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {interlocutors.map((item) => (
                <li className="context-node border p-4" key={item.title}>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/80">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ButtonLink href="/es/contacto">Iniciar una conversación -&gt;</ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
