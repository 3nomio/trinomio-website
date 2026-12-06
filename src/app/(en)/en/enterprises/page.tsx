import { ButtonLink } from "@/components/ButtonLink";
import { CapitalLayerDiagram } from "@/components/CapitalLayerDiagram";
import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { OrbitalDivider } from "@/components/OrbitalDivider";
import { ScrollNavigation } from "@/components/ScrollNavigation";
import { SectionHeading } from "@/components/SectionHeading";
import { ValueLoopDiagram } from "@/components/ValueLoopDiagram";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprises — Incubating Energy Enterprises | Trinomio",
  description:
    "Trinomio incubates Energy Enterprises: energy companies structured to be financeable, able to capture and renew the value of the transition over time.",
};

const firmLayers = [
  {
    label: "Asset layer · SPV",
    title: "Protects and organizes one asset.",
    points: [
      "One asset, one contract, a fixed level of leverage.",
      "Its rigidity is useful for debt discipline.",
      "It is not designed to move when the opportunity moves.",
    ],
  },
  {
    label: "Enterprise layer · EE",
    title: "Organizes capabilities to capture successive opportunities.",
    points: [
      "Brings together assets, contracts, data, reserves, knowledge and relationships.",
      "Governance and measurement that capital can evaluate.",
      "Dynamic capabilities to reconfigure in time.",
    ],
  },
] as const;

const renewalCycle = [
  { title: "Capture", text: "Realize the value of the current opportunity with operating discipline." },
  { title: "Measure", text: "Track the spread between return on capital and the cost of capital." },
  { title: "Prepare", text: "Validate the next opportunity in 3Labs and EFI while the current one still creates value." },
  { title: "Reconfigure", text: "Use reserves, knowledge, relationships and technology options to renew the enterprise." },
] as const;

const roles = [
  {
    name: "Trinomio · 3Labs",
    role: "Discovers",
    text: "Knowledge, incubation and structuring laboratory. Provides the intellectual capital — the EFI method, the models and country calibration — without owning assets.",
  },
  {
    name: "Aureon Nexus",
    role: "Transfers · Enterprise platform (HoldCo)",
    text: "Forms the Energy Enterprises, pools them into a portfolio and brings them to capital.",
  },
  {
    name: "SANSES",
    role: "Sustains · Application case in development",
    text: "First application case of the framework. Power purchase agreement signed, on its way to commercial operation (COD). We report each stage once it is verified.",
  },
  {
    name: "FICR",
    role: "Potential institutional capital vehicle",
    text: "A vehicle, not the origin of value: value is created earlier, in the enterprise. It is administered by a SAFI (regulated fund manager) and its investment committee decides; Aureon Nexus may act as specialized manager where appropriate.",
  },
] as const;

const valueThread = [
  {
    term: "Energy",
    verb: "Value Discovery",
    boundary: "Boundary: the system",
    text: "Relieving a physical constraint of the energy system reveals the marginal economic value: how much the system saves if that limit is relaxed. It is a signal, not yet income.",
  },
  {
    term: "Firm",
    verb: "Value Evaluation",
    boundary: "Boundary: the perimeter",
    text: "The enterprise isolates the capturable part of that value, measures it, verifies it and normalizes it to one standard. That turns it into a comparable cash flow.",
  },
  {
    term: "Capital",
    verb: "Value Structuring",
    boundary: "Boundary: the portfolio",
    text: "Normalized cash flows are pooled into structured, investable vehicles. The investor receives a claim on those flows and, in return, capital lands on the enterprise.",
  },
] as const;

// Moved from the former Costa Rica Opportunity page, which now serves as the
// Transition tab and keeps context only.
const structuringSteps = [
  "Structure asset",
  "Govern cash flow",
  "Compress risk",
  "Refinance, pool, securitize, or transfer into capital-market vehicles",
] as const;

export default function EnglishEnterprisesPage() {
  return (
    <>
      <EnglishMicroNav active="enterprises" />
      <main>
        <ScrollNavigation ariaLabel="Quick navigation" indexLabel="↑ Back to top" menuHref="/en" menuLabel="← Home" />

        <section className="relative overflow-hidden bg-trinomio-navy-deep px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_18%,rgba(23,215,255,0.16),transparent_30rem),radial-gradient(circle_at_78%_28%,rgba(96,157,255,0.2),transparent_34rem),linear-gradient(180deg,var(--navy),var(--navy-deep))]" />
          <div className="adaptive-grid absolute inset-0 z-0 opacity-50" />
          <div className="relative z-10 mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-trinomio-green">
              Enterprises · Energy → Firm ← Capital
            </p>
            <h1 className="mt-10 max-w-6xl text-[clamp(2.5rem,10.8vw,3.25rem)] font-semibold leading-[1.04] sm:text-7xl sm:leading-[1.02]">
              We incubate enterprises to capture the value of today and tomorrow.
            </h1>
            <p className="mt-8 max-w-4xl text-xl leading-8 text-[#E2E6E9]/92">
              The Energy Enterprise (EE) is an energy company structured to be
              financeable. It is not just a project: it brings together assets,
              contracts, data, reserves, knowledge, relationships and dynamic
              capabilities to seize successive opportunities.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32" id="enterprise-layer">
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Asset and enterprise"
              title="The SPV protects an asset. The enterprise captures successive opportunities."
              description="Both are needed. The project vehicle brings credit discipline; the enterprise layer brings the ability to adapt when value moves."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {firmLayers.map((item, index) => (
                <article
                  className={`flow-card border p-6 ${index === 1 ? "border-trinomio-cyan/35 bg-white/[0.06]" : "border-white/12 bg-white/[0.035]"}`}
                  key={item.label}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-cyan">{item.label}</p>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight text-white">{item.title}</h3>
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

        <section className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32" id="renewal">
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Renewal cycle"
              title="Renew before returns converge to the cost of capital."
              description="Every advantage erodes: competition and asset maturity push returns toward the cost of capital. An adaptive enterprise prepares the next opportunity while the current one still creates value."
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
              We do not promise automatic growth. The enterprise renews itself
              when justified opportunities exist, and every decision is measured
              by its incremental value and with capital discipline.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32" id="roles">
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Roles"
              title="Trinomio discovers; the enterprise sustains; Aureon Nexus transfers."
              description="Each actor has a distinct role, and we state it openly."
            />
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {roles.map((item) => (
                <li className="diagram-card p-6" key={item.name}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-green">{item.role}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{item.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-4xl text-sm leading-6 text-[#E2E6E9]/72">
              Neither Trinomio nor Aureon Nexus manages funds or acts as a
              fiduciary. This content is not an offer or a solicitation of
              investment.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy-elevated px-5 py-24 sm:px-8 lg:py-32" id="value-thread">
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="The value thread"
              title="A framework to connect energy with capital"
              description="Relieving the physical constraints of the energy system reveals the marginal economic value; the enterprise isolates the capturable part and normalizes it to one standard; and that value is transferred into structured, investable vehicles, in exchange for the capital that lands on the enterprise."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {valueThread.map((step) => (
                <article
                  className="flow-card relative overflow-hidden border border-white/12 bg-trinomio-navy-glass p-6 backdrop-blur"
                  key={step.term}
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-trinomio-cyan">{step.term}</p>
                  <h3 className="mt-6 text-3xl font-semibold text-white">{step.verb}</h3>
                  <p className="mt-2 text-sm text-trinomio-green">{step.boundary}</p>
                  <p className="mt-4 text-base leading-7 text-[#E2E6E9]/90">{step.text}</p>
                </article>
              ))}
            </div>
            <p className="accent-callout mt-10 border p-5 text-lg leading-8 text-white">
              This is the EFI framework (Energy Finance Integration): the same
              value runs through the three terms of the thesis. It is born as
              marginal value in the energy system, becomes a normalized cash flow
              in the enterprise and ends as an asset the capital market can buy.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32" id="capital-structuring">
          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.72fr_1fr]">
              <SectionHeading
                eyebrow="Not only project development"
                title="Capital structuring."
                description="Long-term PPA and EaaS contracts do not become bankable automatically. They need governance, underwriting discipline, enforceable controls and a path toward capital recycling."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="border border-white/10 bg-white/[0.04] p-5">
                  <h3 className="text-xl font-semibold text-white">Traditional model</h3>
                  <p className="mt-4 text-sm leading-6 text-[#E2E6E9]/84">
                    Build asset → sign PPA/EaaS → hold to maturity.
                  </p>
                </article>
                <article className="border border-trinomio-cyan/24 bg-trinomio-cyan/10 p-5">
                  <h3 className="text-xl font-semibold text-white">Trinomio-oriented model</h3>
                  <p className="mt-4 text-sm leading-6 text-[#E2E6E9]/88">
                    Structure asset → govern cash flow → compress risk → create
                    a pathway toward liquidity and faster capital recycling.
                  </p>
                </article>
              </div>
            </div>
            <ol className="mt-12 grid gap-4 md:grid-cols-4">
              {structuringSteps.map((step, index) => (
                <li className="min-h-40 border border-white/10 bg-white/[0.04] p-5" key={step}>
                  <span className="text-sm text-trinomio-cyan">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-6 text-lg font-semibold leading-tight text-white">{step}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-4xl text-base leading-7 text-[#E2E6E9]/88">
              The target is not a guaranteed exit. It is a capital-recycling
              pathway: structure the cash-flow asset today so that future
              refinancing, pooling, securitization and capital-market
              participation can be evaluated with stronger institutional
              evidence.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section className="institutional-section relative scroll-mt-24 overflow-hidden bg-trinomio-navy-deep px-5 py-24 sm:px-8 lg:py-32" id="capital-layer">
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Capital layer"
              title="The capital layer: more than a fund"
              description="Capital does not arrive through a single route, nor does it stay forever. It enters, is held, is realised and goes back to work."
            />
            <CapitalLayerDiagram locale="en" />
            <p className="mt-10 max-w-4xl text-sm leading-6 text-[#E2E6E9]/70">
              Structures subject to the applicable legal and regulatory
              framework. This content is not an offer or a solicitation of
              investment.
            </p>
          </div>
        </section>

        <OrbitalDivider />

        <section className="institutional-section relative overflow-hidden bg-trinomio-navy px-5 py-24 sm:px-8 lg:py-32">
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="3Labs · EFI · Enterprises"
              title="Anticipating, demonstrating and capturing form a single cycle."
              description="3Labs anticipates where value is moving; EFI demonstrates and structures it; the enterprise captures it, and its results return to the laboratory."
            />
            <ValueLoopDiagram locale="en" />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/en/contact">Start a conversation -&gt;</ButtonLink>
              <ButtonLink href="/en/efi" variant="secondary">
                See EFI -&gt;
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer locale="en" />
    </>
  );
}
