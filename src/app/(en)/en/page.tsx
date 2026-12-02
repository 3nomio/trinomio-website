import { ButtonLink } from "@/components/ButtonLink";
import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { OrbitalDivider } from "@/components/OrbitalDivider";
import { SectionHeading } from "@/components/SectionHeading";
import { ValueLoopDiagram } from "@/components/ValueLoopDiagram";
import { capabilitiesEn, interlocutorsEn } from "@/lib/content";
import { getEnglishInsights } from "@/lib/insights";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trinomio | Energy → Firm ← Capital",
  description:
    "Value moves. Trinomio anticipates the forces reshaping the economy, discovers where energy value emerges and structures enterprises able to capture it, opening their access to sustainable capital.",
};

const firmContrast = [
  {
    label: "Single asset",
    title: "Protects and organizes one asset.",
    text: "The project vehicle (SPV) organizes one asset, one contract and its debt. That rigidity is useful for credit discipline, but it does not adapt when the opportunity moves.",
  },
  {
    label: "Adaptive enterprise",
    title: "Brings capabilities together to capture successive opportunities.",
    text: "The Energy Enterprise brings together assets, contracts, data, reserves, knowledge and relationships. It can reconfigure before the current advantage runs out, as long as each decision creates incremental value.",
  },
] as const;

const initiatives = [
  {
    title: "SANSES: contract signed with Coopesantos",
    text: "Power purchase agreement signed, on its way to commercial operation (COD). SANSES shows how a solar opportunity becomes a governed structure: contracts, project vehicle, governance and a relationship with a distribution utility. Solar is the first case, not the limit of the model.",
  },
  {
    title: "New Energy Enterprises",
    text: "We have begun relationships to form them, and with established Costa Rican financial institutions. We will update this section as each structure reaches its next stage.",
  },
] as const;

export default function EnglishHome() {
  const recentInsights = getEnglishInsights().slice(0, 3);

  return (
    <>
      <EnglishMicroNav active="home" />
      <main>
        {/* 1. Thesis and value proposition */}
        <Hero locale="en" />

        {/* 2. Brief context */}
        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-28"
          id="context"
        >
          <div className="orbital-field absolute -right-28 top-16 size-80 rounded-full opacity-18" />
          <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <SectionHeading
              eyebrow="Transition"
              title="The transition is not a fixed destination. It is a continuous movement of value."
              description="Technology, geopolitics, regulation and climate change the conditions under which value is created. What pays today may stop paying, and new opportunities appear before they have a price. Enterprises must be able to adapt to capture them."
            />
            <div>
              <ButtonLink href="/en/costa-rica-opportunity" variant="secondary">
                Why the economy is changing -&gt;
              </ButtonLink>
            </div>
          </div>
        </section>

        <OrbitalDivider />

        {/* 3. Three capabilities of equal weight */}
        <section
          className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32"
          id="capacidades"
        >
          <div className="orbital-field absolute left-[-10rem] top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Three complementary capabilities"
              title="Anticipate. Demonstrate and structure. Capture."
              description="3Labs anticipates where value is moving; EFI demonstrates and structures it; Energy Enterprises capture and renew it over time."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {capabilitiesEn.map((item) => (
                <article className="diagram-card flex flex-col p-6" key={item.name}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-green">
                    {item.verb}
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold text-white">{item.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-trinomio-cyan">{item.question}</p>
                  <p className="mt-5 text-sm leading-6 text-[#E2E6E9]/88">{item.text}</p>
                  <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-[#E2E6E9]/78">
                    <span className="font-semibold text-white">Result: </span>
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
            <ValueLoopDiagram
              caption="The relationship is iterative. Foresight produces hypotheses and scenarios; EFI tests them; decisions become enterprise structures, and their results feed new foresight."
              locale="en"
            />
          </div>
        </section>

        <OrbitalDivider />

        {/* 4. The enterprise at the centre */}
        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="enterprise"
        >
          <div className="orbital-field absolute -right-24 top-20 size-96 rounded-full opacity-18" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="The enterprise at the centre"
              title="Capital does not land on energy directly. It lands on an enterprise prepared to receive it."
              description="The enterprise is the unit that translates the physics of energy into cash flows, contracts and governance that capital can evaluate."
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
                  <h3 className="mt-4 text-2xl font-semibold leading-tight text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-[#E2E6E9]/88">{item.text}</p>
                </article>
              ))}
            </div>
            <p className="accent-callout mt-8 border p-5 text-sm leading-6 text-[#E2E6E9]/90">
              Trinomio discovers; the enterprise sustains; Aureon Nexus transfers.
              Trinomio provides the intellectual capital — the EFI method, the
              models and country calibration — without owning assets. The Energy
              Enterprise, such as SANSES, captures and sustains the value as a
              measured cash flow. Aureon Nexus forms those enterprises, pools
              them into a portfolio and brings them to capital.
            </p>
            <div className="mt-8">
              <ButtonLink href="/en/enterprises">How we incubate enterprises -&gt;</ButtonLink>
            </div>
          </div>
        </section>

        <OrbitalDivider />

        {/* 5. From thesis to reality */}
        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy-elevated px-5 py-24 sm:px-8 lg:py-32"
          id="cases"
        >
          <div className="orbital-field absolute -right-24 top-16 size-80 rounded-full opacity-20" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="From thesis to reality"
              title="Initiatives under way, with their verifiable status."
              description="We present only facts and confirmed stages. Each initiative is updated when it reaches its next stage."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {initiatives.map((item) => (
                <article className="diagram-card p-6" key={item.title}>
                  <h3 className="text-2xl font-semibold leading-tight text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-[#E2E6E9]/88">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <OrbitalDivider />

        {/* 6. Latest Insights */}
        <section
          className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32"
          id="insights"
        >
          <div className="orbital-field absolute -right-24 -top-24 size-80 rounded-full opacity-20" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Insights"
              title="What we are observing and learning."
              description="Analysis on sector foresight, energy and financial intelligence, and business transformation."
            />
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {recentInsights.map((insight, index) => (
                <Link
                  className="diagram-card group relative flex min-h-[28rem] overflow-hidden border border-white/12 bg-white/[0.04] p-6 text-white transition hover:-translate-y-1 hover:border-trinomio-green/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trinomio-cyan"
                  href={`/en/insights/${insight.slug}`}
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
                      <h3 className="text-2xl font-semibold leading-tight">{insight.title}</h3>
                      <p className="mt-5 line-clamp-3 text-sm leading-6 text-[#E2E6E9]/78">
                        {insight.excerpt}
                      </p>
                    </div>
                    <span className="mt-10 text-sm font-semibold text-trinomio-green transition group-hover:text-white">
                      Read insight
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href="/en/insights" variant="secondary">
                See all articles -&gt;
              </ButtonLink>
            </div>
          </div>
        </section>

        <OrbitalDivider />

        {/* 7. Invitation to talk */}
        <section className="relative overflow-hidden bg-trinomio-navy-deep px-5 py-20 sm:px-8 lg:py-28" id="contact">
          <div className="accent-callout relative mx-auto max-w-7xl border p-8">
            <SectionHeading
              eyebrow="Contact"
              title="Let's talk about preparing your organization for the next opportunities of the energy transition."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {interlocutorsEn.map((item) => (
                <li className="context-node border p-4" key={item.title}>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-[#E2E6E9]/80">{item.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ButtonLink href="/en/contact">Start a conversation -&gt;</ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer locale="en" />
    </>
  );
}
