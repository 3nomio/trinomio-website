import type { ReactNode } from "react";
import Link from "next/link";
import { brandFonts } from "@/app/fonts";
import {
  container,
  display,
  Eyebrow,
  h2,
  label,
  lightCard,
  pillPrimary,
  section,
} from "@/components/BrandUi";
import type { AboutCopy } from "@/lib/about";

// Body of /es/quienes-somos and /en/about. All text comes from src/lib/about.ts.

const capabilityAccents = [
  { border: "border-[#00A1C6]", text: "text-[#007899]" },
  { border: "border-[#6B9215]", text: "text-[#6B9215]" },
  { border: "border-[#005DCC]", text: "text-[#005DCC]" },
] as const;

export function AboutPage({ copy }: { copy: AboutCopy }) {
  const { capabilities, closing, founder, hero, line, philosophy, structuring, work } = copy;

  return (
    <main
      className={`${brandFonts} bg-[#F4F6F9] text-[#2A3954] [font-family:var(--font-brand-sans)]`}
    >
      <section className="bg-[#031837] px-[6%] pb-16 pt-14 lg:pb-[5.5rem] lg:pt-[4.5rem]">
        <div className={`${container} grid gap-10 lg:grid-cols-[1fr_21.25rem] lg:items-end lg:gap-14`}>
          <div>
            <Eyebrow tone="lime">Trinomio · ESG–Energy Finance</Eyebrow>
            <h1
              className={`${display} text-[2.125rem] leading-[1.1] text-white sm:text-[2.75rem] xl:text-[3.375rem]`}
            >
              {hero.title}
            </h1>
            <p className="mt-6 max-w-[42.5rem] text-lg leading-[1.55] text-[#BED2E9]">{hero.text}</p>
          </div>
          <div className="border-l-4 border-[#9ECE03] pl-7">
            <p className={`${display} text-[3.25rem] leading-none text-[#00C7F5] lg:text-[3.75rem]`}>
              {hero.figure}
            </p>
            <p className="mt-3 text-base leading-[1.5] text-[#BED2E9]">{hero.figureText}</p>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <Eyebrow>{line.eyebrow}</Eyebrow>
          <h2 className={`${h2} max-w-[56rem] text-[#031837]`}>{line.title}</h2>
          <p className="mt-5 max-w-[54rem] text-[1.0625rem] leading-[1.6]">{line.text}</p>
          <div
            aria-label={line.description}
            className={`${lightCard} mt-10 p-4 sm:p-8 lg:mt-11`}
            role="img"
          >
            <WideLine line={line} />
            <CompactLine line={line} />
          </div>
        </div>
      </section>

      <section className="px-[6%] pb-16 lg:pb-24">
        <div className={container}>
          <Eyebrow>{structuring.eyebrow}</Eyebrow>
          <h2 className={`${h2} max-w-[56rem] text-[#031837]`}>{structuring.title}</h2>
          <p className="mt-5 max-w-[55rem] text-[1.0625rem] leading-[1.6]">{structuring.text}</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className={`${lightCard} border-t-4 border-[#C7D1DE] p-7 lg:p-8`}>
              <h3 className={`${label} text-[#5A6A84]`}>{structuring.separate.label}</h3>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-[0.9375rem]">
                <span className="rounded-[0.625rem] border border-dashed border-[#8EA5C3] px-4 py-3 text-[#5A6A84]">
                  {structuring.separate.from}
                </span>
                <span aria-hidden="true" className="text-[1.375rem] font-semibold text-[#8EA5C3]">
                  {"//"}
                </span>
                <span className="rounded-[0.625rem] bg-[#EDF1F7] px-4 py-3 font-semibold text-[#031837]">
                  {structuring.separate.to}
                </span>
              </div>
              <p className="mt-5 text-base leading-[1.55]">{structuring.separate.text}</p>
            </div>
            <div className="rounded-[0.875rem] border-t-4 border-[#9ECE03] bg-[#031837] p-7 lg:p-8">
              <h3 className={`${label} text-[#9ECE03]`}>{structuring.trinomio.label}</h3>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-[0.9375rem] font-semibold text-white">
                <span className="rounded-[0.625rem] border border-[#00A1C6] bg-[#0B2142] px-4 py-3">
                  {structuring.trinomio.from}
                </span>
                <span aria-hidden="true" className="text-[1.375rem] text-[#9ECE03]">
                  →
                </span>
                <span className="rounded-[0.625rem] border border-[#3A8BFE] bg-[#0B2142] px-4 py-3">
                  {structuring.trinomio.to}
                </span>
              </div>
              <p className="mt-5 text-base leading-[1.55] text-[#BED2E9]">
                {structuring.trinomio.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${section} bg-[#EDF1F7]`}>
        <div className={`${container} grid gap-9 lg:grid-cols-[23.75rem_1fr] lg:gap-12`}>
          <div>
            <Eyebrow>{founder.eyebrow}</Eyebrow>
            <h2 className={`${display} text-[1.75rem] leading-[1.2] text-[#031837] lg:text-[2rem]`}>
              {founder.name}
            </h2>
            <p className="mt-2.5 text-base text-[#5A6A84]">{founder.role}</p>
          </div>
          <ul className="grid gap-3.5">
            {founder.facts.map((fact) => (
              <li
                className="rounded-xl bg-[#FBFCFD] px-6 py-[1.125rem] text-base leading-[1.5]"
                key={fact.strong}
              >
                <strong className="font-semibold text-[#031837]">{fact.strong}</strong>
                {fact.rest}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-[6%] pt-16 lg:scroll-mt-5 lg:pt-24" id="trabajo-en-curso">
        <div className={`${container} ${lightCard} border-l-4 border-[#9ECE03] p-7 lg:p-10`}>
          <Eyebrow>{work.eyebrow}</Eyebrow>
          <h2 className={`${display} text-[1.5rem] leading-[1.25] text-[#031837] lg:text-[1.75rem]`}>
            {work.title}
          </h2>
          <p className="mt-4 max-w-[54rem] text-[1.0625rem] leading-[1.6]">{work.text}</p>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <Eyebrow>{capabilities.eyebrow}</Eyebrow>
          <h2 className={`${h2} max-w-[56rem] text-[#031837]`}>{capabilities.title}</h2>
          <ol className="mt-10 grid gap-4 lg:grid-cols-3">
            {capabilities.items.map((item, index) => {
              const accent = capabilityAccents[index];
              return (
                <li className={`${lightCard} border-t-4 p-7 ${accent.border}`} key={item.title}>
                  <p aria-hidden="true" className={`${display} text-3xl leading-none ${accent.text}`}>
                    0{index + 1}
                  </p>
                  <h3 className={`${display} mt-4 text-[1.3125rem] text-[#031837]`}>{item.title}</h3>
                  {item.alias ? (
                    <p className={`${label} mt-1 text-[#5A6A84]`} lang="en">
                      {item.alias}
                    </p>
                  ) : null}
                  <p className="mt-3 text-base leading-[1.55]">{item.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className={`${section} bg-[#EDF1F7]`}>
        <div className={container}>
          <Eyebrow>{philosophy.eyebrow}</Eyebrow>
          <h2 className={`${h2} max-w-[56rem] text-[#031837]`}>{philosophy.title}</h2>
          <dl className="mt-10 grid gap-8 border-t border-[#C7D1DE] pt-8 lg:grid-cols-3">
            {philosophy.principles.map((principle) => (
              <div key={principle.title}>
                <dt className={`${display} text-[1.3125rem] text-[#031837]`}>{principle.title}</dt>
                <dd className="mt-2.5 text-base leading-[1.55]">{principle.text}</dd>
              </div>
            ))}
          </dl>
          <p
            className={`${display} mt-10 max-w-[54rem] border-l-4 border-[#9ECE03] pl-6 text-xl leading-[1.4] text-[#031837] lg:text-2xl`}
          >
            {philosophy.quote}
          </p>
        </div>
      </section>

      <section className="bg-[#031837] px-[6%] py-14 lg:py-20">
        <div className={`${container} flex flex-wrap items-center justify-between gap-6`}>
          <p className={`${display} text-[1.375rem] text-[#9ECE03] lg:text-2xl`}>{closing.motto}</p>
          <Link className={pillPrimary} href={closing.href}>
            {closing.cta}
          </Link>
        </div>
      </section>
    </main>
  );
}

const bar = "flex items-center justify-center text-center text-sm font-semibold";

// Six stages left to right: engineering covers stages 2–3, Trinomio all six.
function WideLine({ line }: { line: AboutCopy["line"] }) {
  return (
    <div className="hidden grid-cols-[9.5rem_repeat(6,1fr)] lg:grid">
      <span />
      {line.stages.map((stage) => (
        <span
          className="flex items-end justify-center px-2 pb-3 text-center text-sm font-semibold leading-5"
          key={stage}
        >
          {stage}
        </span>
      ))}
      <span className="flex items-center text-[0.9375rem] font-semibold text-[#5A6A84]">
        {line.engineering}
      </span>
      <LineCells className="py-5">
        <span className="col-span-2 col-start-2 mx-1.5 h-9 rounded-lg bg-[#C7D1DE]" />
      </LineCells>
      <span className="flex items-center text-[0.9375rem] font-semibold text-[#031837]">Trinomio</span>
      <LineCells className="py-5">
        <span className="col-span-6 mx-1.5 grid h-9 grid-cols-6 overflow-hidden rounded-lg bg-[#031837]">
          <span className={`${bar} bg-[#00A1C6] text-[#031837]`}>EFI</span>
          <span className={`${bar} col-span-2 col-start-5 bg-[#9ECE03] text-[#031837]`}>
            {line.leap}
          </span>
        </span>
      </LineCells>
    </div>
  );
}

function LineCells({ children, className }: { children: ReactNode; className: string }) {
  return (
    <span
      className={`col-span-6 grid grid-cols-6 border-r border-[#DBE2EC] bg-[repeating-linear-gradient(90deg,#DBE2EC_0_1px,transparent_1px_calc(100%/6))] ${className}`}
    >
      {children}
    </span>
  );
}

// The same line top to bottom, for narrow screens.
function CompactLine({ line }: { line: AboutCopy["line"] }) {
  return (
    <div className="grid grid-cols-[1fr_4.25rem_4.75rem] grid-rows-[auto_repeat(6,3.5rem)] gap-x-2 sm:grid-cols-[1fr_8rem_8rem] text-sm leading-5 lg:hidden">
      <span className="col-start-2 row-start-1 flex items-end justify-center pb-3 text-center text-[0.8125rem] font-semibold leading-[1.125rem] text-[#5A6A84]">
        {line.engineering}
      </span>
      <span className="col-start-3 row-start-1 flex items-end justify-center pb-3 text-center text-[0.8125rem] font-semibold leading-[1.125rem] text-[#031837]">
        Trinomio
      </span>
      {line.stages.map((stage, index) => (
        <span
          className="col-span-3 col-start-1 flex items-center border-t border-[#DBE2EC] pr-[10rem] font-semibold sm:pr-[17rem]"
          key={stage}
          style={{ gridRowStart: index + 2 }}
        >
          {stage}
        </span>
      ))}
      <span className="col-start-2 row-span-2 row-start-3 my-1.5 rounded-lg bg-[#C7D1DE]" />
      <span className="col-start-3 row-span-6 row-start-2 my-1.5 grid grid-rows-6 overflow-hidden rounded-lg bg-[#031837]">
        <span className={`${bar} bg-[#00A1C6] text-[#031837]`}>EFI</span>
        <span className={`${bar} row-span-2 row-start-5 bg-[#9ECE03] px-2 text-[#031837]`}>
          {line.leap}
        </span>
      </span>
    </div>
  );
}
