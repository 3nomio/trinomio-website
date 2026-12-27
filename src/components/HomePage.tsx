import type { ReactNode } from "react";
import Link from "next/link";
import { brandFonts } from "@/app/fonts";
import { BridgeDiagram } from "@/components/BridgeDiagram";
import type { HomeCopy } from "@/lib/home";
import type { Insight } from "@/lib/insights";

// Home page body, shared by /es and /en. All text comes from src/lib/home.ts.
// Link colours carry `!` because globals.css sets an unlayered `a { color: inherit }`.

const display = "[font-family:var(--font-brand-display)] font-bold";
const h2 = `${display} text-[1.75rem] leading-[1.17] sm:text-[2rem] lg:text-[2.375rem]`;
const container = "mx-auto w-full max-w-[75rem]";
const section = "px-[6%] py-16 lg:py-24";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A1C6]";
const pill = `inline-flex min-h-[3.25rem] items-center justify-center rounded-full border px-7 py-3 text-center text-base font-semibold transition duration-200 ${focus}`;
const pillPrimary = `${pill} border-transparent bg-[#9ECE03] text-[#031837]! hover:bg-[#B4E31A]`;
const pillOutline = `${pill} border-[#3A8BFE] text-white! hover:bg-[#3A8BFE]/20`;
const lightCard = "rounded-[0.875rem] bg-[#FBFCFD] shadow-[0_1px_3px_rgba(3,24,55,0.08)]";

const answerAccents = [
  { border: "border-[#00A1C6]", text: "text-[#007899]" },
  { border: "border-[#005DCC]", text: "text-[#005DCC]" },
  { border: "border-[#007899]", text: "text-[#007899]" },
  { border: "border-[#9ECE03]", text: "text-[#9ECE03]" },
] as const;

const capabilityAccents = [
  { border: "border-[#00C7F5]", text: "text-[#00C7F5]" },
  { border: "border-[#9ECE03]", text: "text-[#9ECE03]" },
  { border: "border-[#3A8BFE]", text: "text-[#3A8BFE]" },
] as const;

type HomePageProps = {
  copy: HomeCopy;
  insights: readonly Insight[];
  locale: "es" | "en";
};

export function HomePage({ copy, insights, locale }: HomePageProps) {
  const { about, answers, board, bridge, closing, hero, links, shift } = copy;
  const dateFormat = new Intl.DateTimeFormat(locale === "es" ? "es-CR" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <main
      className={`${brandFonts} bg-[#F4F6F9] text-[#2A3954] [font-family:var(--font-brand-sans)]`}
    >
      <section className="bg-[#031837] px-[6%] pb-16 pt-14 lg:pb-24 lg:pt-[4.5rem]">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-14`}>
          <div>
            <Eyebrow tone="lime">Trinomio · ESG–Energy Finance</Eyebrow>
            <h1
              className={`${display} text-[2.125rem] leading-[1.1] text-white sm:text-[2.75rem] xl:text-[3.375rem]`}
            >
              {hero.title}
            </h1>
            <p className="mt-7 max-w-[37.5rem] text-lg leading-[1.5] text-[#BED2E9] lg:text-xl">
              {hero.text}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link className={pillPrimary} href={links.contact}>
                {hero.primary}
              </Link>
              <Link className={pillOutline} href={links.efi}>
                {hero.secondary}
              </Link>
            </div>
          </div>
          <DayChart labels={copy.chart} />
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <Eyebrow>{shift.eyebrow}</Eyebrow>
          <h2 className={`${h2} max-w-[54rem] text-[#031837]`}>{shift.title}</h2>
          <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2">
            <div className={`${lightCard} border-t-4 border-[#C7D1DE] p-7 lg:p-9`}>
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-[#5A6A84]">
                {shift.before.label}
              </p>
              <p className={`${display} mt-4 text-xl leading-[1.4] lg:text-[1.375rem]`}>
                {shift.before.question}
              </p>
            </div>
            <div className="rounded-[0.875rem] border-t-4 border-[#9ECE03] bg-[#031837] p-7 lg:p-9">
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-[#9ECE03]">
                {shift.after.label}
              </p>
              <p className={`${display} mt-4 text-xl leading-[1.4] text-white lg:text-[1.375rem]`}>
                {shift.after.question}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-[6%] pb-16 lg:pb-24">
        <div className={container}>
          <Eyebrow>{answers.eyebrow}</Eyebrow>
          <h2 className={`${h2} max-w-[54rem] text-[#031837]`}>{answers.title}</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {answers.items.map((item, index) => {
              const accent = answerAccents[index];
              const dark = index === answers.items.length - 1;
              return (
                <li
                  className={`border-t-4 px-7 py-8 ${accent.border} ${dark ? "rounded-[0.875rem] bg-[#031837]" : lightCard}`}
                  key={item.title}
                >
                  <p aria-hidden="true" className={`${display} text-[2.5rem] leading-none ${accent.text}`}>
                    0{index + 1}
                  </p>
                  <h3
                    className={`${display} mt-5 text-xl leading-[1.3] ${dark ? "text-white" : "text-[#031837]"}`}
                  >
                    {item.title}
                  </h3>
                  <p className={`mt-3 text-base leading-[1.55] ${dark ? "text-[#BED2E9]" : ""}`}>
                    {item.text}
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="mt-7 text-sm leading-6 text-[#5A6A84]">{answers.note}</p>
        </div>
      </section>

      <section className={`${section} bg-[#EDF1F7]`}>
        <div className={`${container} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14`}>
          <div>
            <Eyebrow>{board.eyebrow}</Eyebrow>
            <h2 className={`${h2} text-[#031837]`}>{board.title}</h2>
            <p
              className={`${display} ${lightCard} mt-8 px-7 py-6 text-xl leading-[1.35] text-[#031837] lg:px-8 lg:py-7 lg:text-[1.625rem]`}
            >
              {board.question}
            </p>
          </div>
          <div className="lg:pt-2">
            <ol className="grid gap-4">
              {board.points.map((point, index) => (
                <li className="flex items-start gap-4" key={point}>
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#031837] text-sm font-semibold text-[#9ECE03]"
                  >
                    {index + 1}
                  </span>
                  <span className="mt-0.5 text-[1.0625rem] leading-[1.55]">{point}</span>
                </li>
              ))}
            </ol>
            <p className="mt-7 text-[1.0625rem] font-semibold leading-[1.55] text-[#031837]">
              {board.closing}
            </p>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <Eyebrow>{bridge.eyebrow}</Eyebrow>
          <h2 className={`${h2} max-w-[56rem] text-[#031837]`}>{bridge.title}</h2>
          <figure className="mt-10 rounded-[1.125rem] bg-[#031837] px-5 py-8 sm:px-10 lg:mt-12 lg:pt-10">
            <p className={`${display} text-center text-[1.0625rem] leading-7 text-white`}>
              {bridge.caption}
            </p>
            <div className="mx-auto max-w-lg lg:max-w-none">
              <BridgeDiagram labels={bridge.labels} />
            </div>
            <ul className="mt-7 flex flex-col items-center gap-x-8 gap-y-2 border-t border-[#14294A] pt-6 text-[0.9375rem] text-[#BED2E9] sm:flex-row sm:flex-wrap sm:justify-center">
              {bridge.roles.map((role) => (
                <li key={role.who}>
                  <strong className="font-semibold text-white">{role.who}</strong> {role.does}
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </section>

      <section className={`${section} bg-[#031837]`}>
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-[1fr_21.25rem] lg:items-end lg:gap-14">
            <div>
              <Eyebrow tone="lime">{about.eyebrow}</Eyebrow>
              <h2 className={`${h2} text-white`}>{about.title}</h2>
              <p className="mt-5 text-lg leading-[1.6] text-[#BED2E9]">{about.text}</p>
            </div>
            <div className="border-l-4 border-[#9ECE03] pl-7">
              <p className={`${display} text-[3.25rem] leading-none text-[#00C7F5] lg:text-6xl`}>
                {about.figure}
              </p>
              <p className="mt-3 text-base leading-[1.5] text-[#BED2E9]">{about.figureText}</p>
            </div>
          </div>
          <h3 className="mt-14 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-[#8EA5C3] lg:mt-16">
            {about.capabilitiesTitle}
          </h3>
          <ol className="mt-5 grid gap-4 lg:grid-cols-3">
            {about.capabilities.map((item, index) => {
              const accent = capabilityAccents[index];
              return (
                <li
                  className={`rounded-[0.875rem] border-t-4 bg-[#0B2142] p-7 ${accent.border}`}
                  key={item.title}
                >
                  <p aria-hidden="true" className={`${display} text-3xl leading-none ${accent.text}`}>
                    0{index + 1}
                  </p>
                  <h4 className={`${display} mt-4 text-[1.3125rem] text-white`}>{item.title}</h4>
                  {item.alias ? (
                    <p
                      className="mt-1 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-[#8EA5C3]"
                      lang="en"
                    >
                      {item.alias}
                    </p>
                  ) : null}
                  <p className="mt-3 text-base leading-[1.55] text-[#BED2E9]">{item.text}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#14294A] pt-8">
            <p className={`${display} text-[1.375rem] text-[#9ECE03]`}>{about.motto}</p>
            <Link className={pillOutline} href={links.about}>
              {about.cta}
            </Link>
          </div>
        </div>
      </section>

      <section className={`${section} scroll-mt-24`} id="insights">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{copy.insights.eyebrow}</Eyebrow>
              <h2 className={`${display} text-[1.625rem] leading-[1.2] text-[#031837] lg:text-[2rem]`}>
                {copy.insights.title}
              </h2>
            </div>
            <Link
              className={`inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-[#005DCC]! underline! underline-offset-4 hover:text-[#031837]! ${focus}`}
              href={links.insights}
            >
              {copy.insights.all}
            </Link>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {copy.insights.featured.map(({ slug, tag }) => {
              const insight = insights.find((item) => item.slug === slug);
              return insight ? (
                <Link
                  className={`${lightCard} flex flex-col items-start gap-3.5 p-7 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(3,24,55,0.12)] ${focus}`}
                  href={`${links.insights}/${slug}`}
                  key={slug}
                >
                  <span className="rounded-full bg-[#DBE7F8] px-3 py-1 text-xs font-semibold text-[#005DCC]">
                    {tag}
                  </span>
                  <span className={`${display} text-lg leading-[1.35] text-[#031837]`}>
                    {insight.title}
                  </span>
                  <time className="mt-auto text-sm text-[#5A6A84]" dateTime={insight.date}>
                    {dateFormat.format(new Date(insight.date))}
                  </time>
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </section>

      <section className="px-[6%] pb-16 lg:pb-24">
        <div
          className={`${container} flex flex-wrap items-center justify-between gap-8 rounded-[1.25rem] bg-[#031837] px-7 py-10 lg:p-14`}
        >
          <div className="max-w-[40rem]">
            <h2 className={`${display} text-[1.625rem] leading-[1.2] text-white lg:text-[2.125rem]`}>
              {closing.title}
            </h2>
            <p className="mt-3.5 text-[1.0625rem] leading-[1.55] text-[#BED2E9]">{closing.text}</p>
          </div>
          <Link className={pillPrimary} href={links.contact}>
            {closing.cta}
          </Link>
        </div>
      </section>
    </main>
  );
}

function Eyebrow({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "lime" }) {
  return (
    <p
      className={`mb-3.5 text-sm font-semibold uppercase tracking-[0.12em] ${tone === "lime" ? "text-[#9ECE03]" : "text-[#005DCC]"}`}
    >
      {children}
    </p>
  );
}

// Illustrative hourly dispatch, 0 h to 24 h. Invented values, not client data.
const HYDRO = [48, 47, 46, 46, 47, 50, 54, 57, 58, 58, 57, 56, 56, 56, 57, 59, 62, 66, 70, 72, 72, 68, 60, 53, 48];
const SOLAR = [0, 0, 0, 0, 0, 0, 3, 11, 21, 30, 37, 41, 42, 40, 34, 26, 15, 5, 0, 0, 0, 0, 0, 0, 0];
const PURCHASES = [10, 8, 7, 7, 8, 11, 14, 11, 8, 5, 3, 2, 2, 3, 6, 11, 21, 36, 52, 60, 58, 44, 30, 18, 10];

function DayChart({ labels }: { labels: HomeCopy["chart"] }) {
  const x = (hour: number) => hour * 20;
  const y = (value: number) => Number((200 - value * 1.12).toFixed(1));
  const afterHydro = HYDRO;
  const afterSolar = HYDRO.map((value, hour) => value + SOLAR[hour]);
  const total = afterSolar.map((value, hour) => value + PURCHASES[hour]);
  const band = (top: readonly number[], bottom: readonly number[]) =>
    [
      ...top.map((value, hour) => `${x(hour)},${y(value)}`),
      ...bottom.map((value, hour) => `${x(hour)},${y(value)}`).reverse(),
    ].join(" ");
  const layers = [
    { color: "#00A1C6", label: labels.hydro, points: band(afterHydro, HYDRO.map(() => 0)) },
    { color: "#9ECE03", label: labels.solar, points: band(afterSolar, afterHydro) },
    { color: "#3A8BFE", label: labels.purchases, points: band(total, afterSolar) },
  ];

  return (
    <figure className="min-w-0 rounded-2xl bg-[#0B2142] p-5 sm:p-7">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className={`${display} text-[1.0625rem] text-white`}>{labels.title}</span>
        <span className="text-[0.8125rem] text-[#8EA5C3]">{labels.tag}</span>
      </figcaption>
      <svg aria-label={labels.description} className="mt-4 h-auto w-full" role="img" viewBox="0 0 480 228">
        <path d="M0 80 H480 M0 140 H480 M0 200 H480" stroke="#14294A" />
        {layers.map((layer) => (
          <polygon fill={layer.color} key={layer.label} points={layer.points} />
        ))}
        <path d="M380 30 V200" stroke="#FFFFFF" strokeDasharray="4 4" strokeWidth="1.5" />
        <text className="text-[20px] sm:text-[14px]" fill="#FFFFFF" fontWeight="600" textAnchor="end" x="480" y="20">
          {labels.peak}
        </text>
        <g className="text-[19px] sm:text-[14px]" fill="#8EA5C3">
          <text x="0" y="222">
            0 h
          </text>
          <text textAnchor="middle" x="240" y="222">
            12 h
          </text>
          <text textAnchor="end" x="480" y="222">
            24 h
          </text>
        </g>
      </svg>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] text-[#BED2E9]">
        {layers.map((layer) => (
          <li className="flex items-center gap-2" key={layer.label}>
            <span
              aria-hidden="true"
              className="size-3 rounded-[3px]"
              style={{ backgroundColor: layer.color }}
            />
            {layer.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}
