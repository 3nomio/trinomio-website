import { ButtonLink } from "@/components/ButtonLink";
import { RegulatoryFramework } from "@/components/RegulatoryFramework";
import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Transition — Costa Rica | Trinomio",
  description:
    "Why the economy is changing: technology, energy security, regulation and climate, with Costa Rica as the application environment and Central America as the calibration horizon.",
};

const audienceCards = [
  {
    title: "Developers",
    copy: "Partners seeking local structuring capacity, governed execution, and financeable contract architecture.",
  },
  {
    title: "Investors",
    copy: "Capital providers evaluating long-term energy contracts as structured cash-flow assets.",
  },
  {
    title: "DFIs / climate capital",
    copy: "Institutions looking for disciplined pathways from transition need to bankable deployment.",
  },
  {
    title: "Banks and regulated investment vehicles",
    copy: "Credit and fund-vehicle readers focused on risk allocation, monitoring, refinancing, and pooling.",
  },
  {
    title: "Strategic partners",
    copy: "Energy, infrastructure, and regional partners exploring capital-market participation over time.",
  },
] as const;

export default function CostaRicaOpportunityPage() {
  return (
    <>
    <main className="relative overflow-hidden bg-trinomio-navy-deep text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_8%,rgba(23,215,255,0.13),transparent_28rem),radial-gradient(circle_at_78%_18%,rgba(96,157,255,0.14),transparent_34rem),linear-gradient(180deg,var(--navy),var(--navy-deep))]" />
      <EnglishMicroNav active="opportunity" />

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_0.62fr] lg:items-end lg:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-trinomio-cyan">
            Transition · Costa Rica
          </p>
          <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-tight sm:text-6xl">
            Why the economy is changing, and what it means for energy value.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[#E2E6E9]/90">
            Technology, energy security, regulation and climate are shifting
            the economic and energy regime, with effects on competitiveness,
            investment and how firms are organized. The transition is not a
            fixed destination: value moves, and enterprises must be able to
            follow it.
          </p>
        </div>

        <div className="border border-white/12 bg-white/[0.045] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trinomio-green">
            Energy → Firm ← Capital
          </p>
          <p className="mt-4 text-xl font-semibold leading-tight text-white">
            The enterprise is the interface between the physics of energy and
            the risk logic of capital.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.72fr_1fr] lg:py-20">
        <SectionHeading
          eyebrow="Why Costa Rica"
          title="A focused transition context for international capital"
          description="Costa Rica offers a focused context for evaluating how energy-transition execution, long-term contracts, and capital discipline can be organized into bankable investment assets."
        />
        <div className="space-y-5 text-base leading-7 text-[#E2E6E9]/88">
          <p>
            Costa Rica gives international developers, investors, DFIs, banks,
            regulated fund managers, and strategic energy partners a compact market
            context for evaluating how energy-transition execution can connect
            to capital-market discipline.
          </p>
          <p>
            The opportunity is not presented as a mature secondary PPA market.
            It is a liquidity-oriented structuring thesis: design long-term
            energy contracts, monitoring, controls, and risk allocation so that
            future refinancing, pooling, securitization, or transfer becomes
            more credible over time.
          </p>
        </div>
      </section>

      <section
        className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20"
        id="regulatory-framework"
      >
        <RegulatoryFramework locale="en" />
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Who this is for"
          title="International partners reading energy through capital discipline"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {audienceCards.map((card) => (
            <article
              className="border border-white/10 bg-white/[0.04] p-5"
              key={card.title}
            >
              <h2 className="text-lg font-semibold text-white">{card.title}</h2>
              <p className="mt-4 text-sm leading-6 text-[#E2E6E9]/84">
                {card.copy}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10 bg-white/[0.03] px-5 py-16 sm:px-8 lg:py-20" id="context-to-method">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="From context to method"
            title="Costa Rica is the application environment. Central America, the calibration horizon."
            description="An opportunity is not yet a confirmed fact. Trinomio's method separates what is already in force from what is under discussion, and tests each hypothesis before structuring it. Each country needs its own calibration; Central America is a horizon, not a completed expansion."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { name: "3Labs", text: "Anticipates where value is moving.", href: "/en/3labs" },
              { name: "EFI", text: "Demonstrates and structures that value.", href: "/en/efi" },
              { name: "Enterprises", text: "Capture and renew it over time.", href: "/en/enterprises" },
            ].map((item) => (
              <Link
                className="group border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-0.5 hover:border-trinomio-cyan/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trinomio-cyan"
                href={item.href}
                key={item.name}
              >
                <p className="text-2xl font-semibold text-white">{item.name}</p>
                <p className="mt-3 text-sm leading-6 text-[#E2E6E9]/86">{item.text}</p>
                <span className="mt-5 block text-sm font-semibold text-trinomio-cyan group-hover:text-white">
                  See -&gt;
                </span>
              </Link>
            ))}
          </div>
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
