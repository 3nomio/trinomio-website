import Link from "next/link";
import { brandFonts } from "@/app/fonts";
import {
  container,
  display,
  Eyebrow,
  focus,
  h2,
  label,
  lightCard,
  pillPrimary,
  section,
} from "@/components/BrandUi";
import type { EfiCopy } from "@/lib/efi";

// Body of /es/efi and /en/efi. All text comes from src/lib/efi.ts.

// Leaves room for the header, which stays fixed on wide screens only.
const anchor = "lg:scroll-mt-5";
const darkCard = "rounded-[0.875rem] border-t-4 border-[#9ECE03] bg-[#031837] p-7 lg:p-8";
const title = `${h2} max-w-[56rem] text-[#031837]`;

const resourceBorders = [
  "border-[#00A1C6]",
  "border-[#00A1C6]",
  "border-[#9ECE03]",
  "border-[#9ECE03]",
  "border-[#3A8BFE]",
  "border-[#3A8BFE]",
] as const;
const chipTones = [
  "bg-[#EDF1F7] text-[#006783]",
  "bg-[#EDF1F7] text-[#006783]",
  "bg-[#DBE7F8] text-[#0052B3]",
  "bg-[#DBE7F8] text-[#0052B3]",
  "bg-[#EDF1F7] text-[#2A3954]",
  "bg-[#EDF1F7] text-[#2A3954]",
] as const;
const resultBorders = ["border-[#00C7F5]", "border-[#3A8BFE]", "border-[#9ECE03]"] as const;
const caseAccents = [
  { border: "border-[#00A1C6]", text: "text-[#007899]" },
  { border: "border-[#00A1C6]", text: "text-[#007899]" },
  { border: "border-[#005DCC]", text: "text-[#005DCC]" },
  { border: "border-[#9ECE03]", text: "text-[#9ECE03]" },
] as const;
const stageAccents = [
  { border: "border-[#9ECE03]", text: "text-[#9ECE03]" },
  { border: "border-[#00C7F5]", text: "text-[#00C7F5]" },
  { border: "border-[#3A8BFE]", text: "text-[#5C9FFF]" },
] as const;

export function EfiPage({ copy }: { copy: EfiCopy }) {
  const { after, assets, board, flexibility, hero, scenarios, time } = copy;

  return (
    <main
      className={`${brandFonts} bg-[#F4F6F9] text-[#2A3954] [font-family:var(--font-brand-sans)]`}
    >
      <section className="bg-[#031837] px-[6%] pb-16 pt-14 lg:pb-20 lg:pt-[4.5rem]">
        <div className={container}>
          <Eyebrow tone="lime">{hero.eyebrow}</Eyebrow>
          <h1
            className={`${display} max-w-[61rem] text-[1.875rem] leading-[1.14] text-white sm:text-[2.5rem] xl:text-[3.125rem]`}
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[45rem] text-lg leading-[1.5] text-[#BED2E9]">{hero.text}</p>
          <nav aria-label={hero.navLabel} className="mt-9">
            <ol className="flex flex-wrap gap-2.5">
              {hero.nav.map((item, index) => (
                <li key={item}>
                  <a
                    className={`inline-flex min-h-11 items-center rounded-full px-[1.125rem] text-sm font-semibold transition duration-200 ${focus} ${
                      index === 0
                        ? "bg-[#9ECE03] text-[#031837]! hover:bg-[#B4E31A]"
                        : "bg-[#14294A] text-white! hover:bg-[#20395F]"
                    }`}
                    href={`#q${index + 1}`}
                  >
                    {index + 1} · {item}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <section className={`${section} ${anchor}`} id="q1">
        <div className={container}>
          <Eyebrow>{assets.eyebrow}</Eyebrow>
          <h2 className={title}>{assets.title}</h2>
          <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2">
            <div className={`${lightCard} border-t-4 border-[#C7D1DE] p-7 lg:p-8`}>
              <h3 className={`${label} text-[#5A6A84]`}>{assets.supplier.label}</h3>
              <div className="mt-5 flex flex-wrap items-center gap-3.5 font-semibold text-[#031837]">
                <span className="rounded-[0.625rem] bg-[#EDF1F7] px-[1.125rem] py-3.5">
                  {assets.supplier.from}
                </span>
                <span aria-hidden="true" className="text-xl text-[#5A6A84]">
                  →
                </span>
                <span className="rounded-[0.625rem] bg-[#EDF1F7] px-[1.125rem] py-3.5">
                  {assets.supplier.to}
                </span>
              </div>
              <p className="mt-6 text-base leading-[1.55]">{assets.supplier.text}</p>
            </div>
            <div className={darkCard}>
              <h3 className={`${label} text-[#9ECE03]`}>{assets.efi.label}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {assets.efi.resources.map((resource, index) => (
                  <li
                    className={`rounded-[0.625rem] border bg-[#0B2142] p-3 text-center text-sm font-semibold text-white ${resourceBorders[index]}`}
                    key={resource}
                  >
                    {resource}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-[1.55] text-[#BED2E9]">{assets.efi.text}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${section} ${anchor} bg-[#EDF1F7]`} id="q2">
        <div className={container}>
          <Eyebrow>{time.eyebrow}</Eyebrow>
          <h2 className={title}>{time.title}</h2>
          <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2">
            <div className={`${lightCard} border-t-4 border-[#00A1C6] p-7 lg:p-8`}>
              <p className={`${label} text-[#007899]`}>{time.photo.label}</p>
              <h3 className={`${display} mt-1.5 text-[1.3125rem] leading-[1.3] text-[#031837]`}>
                {time.photo.title}
              </h3>
              <PhotoDrawing labels={time.photo} />
              <p className="mt-4 text-base leading-[1.55]">{time.photo.text}</p>
            </div>
            <div className={darkCard}>
              <p className={`${label} text-[#9ECE03]`}>{time.film.label}</p>
              <h3 className={`${display} mt-1.5 text-[1.3125rem] leading-[1.3] text-white`}>
                {time.film.title}
              </h3>
              <FilmDrawing labels={time.film} />
              <p className="mt-4 text-base leading-[1.55] text-[#BED2E9]">{time.film.text}</p>
            </div>
          </div>
          <div
            className={`${lightCard} mt-5 grid gap-x-10 gap-y-3 p-7 lg:grid-cols-2 lg:items-center lg:p-8`}
          >
            <h3 className={`${display} text-[1.3125rem] leading-[1.3] text-[#005DCC]`}>
              {time.contract.title}
            </h3>
            <p className="text-base leading-[1.55]">{time.contract.text}</p>
          </div>
        </div>
      </section>

      <section className={`${section} ${anchor}`} id="q3">
        <div className={container}>
          <Eyebrow>{scenarios.eyebrow}</Eyebrow>
          <h2 className={title}>{scenarios.title}</h2>
          <div className="mt-10 grid items-start gap-10 lg:mt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div>
              <p className="text-[1.0625rem] leading-[1.6]">{scenarios.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {scenarios.items.map((item, index) => (
                  <li
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${chipTones[index]}`}
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-sm leading-[1.55] text-[#5A6A84]">{scenarios.note}</p>
            </div>
            <div className="rounded-[0.875rem] bg-[#031837] p-7 lg:p-8">
              <h3 className={`${label} text-[#9ECE03]`}>{scenarios.insurer.label}</h3>
              <p className="mt-3 text-[1.0625rem] leading-[1.55] text-white">
                {scenarios.insurer.text}
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-3">
                {scenarios.insurer.results.map((result, index) => (
                  <li
                    className={`rounded-[0.625rem] border-t-[3px] bg-[#0B2142] p-4 text-[0.9375rem] font-semibold text-white ${resultBorders[index]}`}
                    key={result}
                  >
                    {result}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-base font-semibold text-[#9ECE03]">
                {scenarios.insurer.closing}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${section} ${anchor} bg-[#EDF1F7]`} id="q4">
        <div className={container}>
          <Eyebrow>{flexibility.eyebrow}</Eyebrow>
          <h2 className={title}>{flexibility.title}</h2>
          <p className="mt-5 max-w-[51rem] text-[1.0625rem] leading-[1.6]">{flexibility.text}</p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {flexibility.steps.map((step, index) => {
              const accent = caseAccents[index];
              const dark = index === flexibility.steps.length - 1;
              return (
                <li
                  className={`border-t-4 p-[1.625rem] ${accent.border} ${dark ? "rounded-[0.875rem] bg-[#031837]" : lightCard}`}
                  key={step}
                >
                  <p aria-hidden="true" className={`${display} text-3xl leading-none ${accent.text}`}>
                    {index + 1}
                  </p>
                  <p
                    className={`mt-4 text-[1.0625rem] font-semibold leading-[1.4] ${dark ? "text-white" : "text-[#031837]"}`}
                  >
                    {step}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className={`${section} ${anchor}`} id="q5">
        <div className={container}>
          <Eyebrow>{board.eyebrow}</Eyebrow>
          <h2 className={title}>{board.title}</h2>
          <ul className="mt-8 grid items-start gap-x-8 lg:mt-10 lg:grid-cols-2">
            {board.questions.map((item) => (
              <li className="border-b border-[#DBE2EC]" key={item.question}>
                <details className="group">
                  <summary
                    className={`flex cursor-pointer list-none items-start justify-between gap-4 py-[1.125rem] text-[1.0625rem] font-semibold leading-[1.45] text-[#031837] hover:text-[#005DCC] [&::-webkit-details-marker]:hidden ${focus}`}
                  >
                    {item.question}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-2xl leading-6 text-[#005DCC] transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-9 pt-1 text-base leading-[1.6]">{item.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${section} bg-[#031837]`}>
        <div className={container}>
          <Eyebrow tone="lime">{after.eyebrow}</Eyebrow>
          <h2 className={`${h2} max-w-[56rem] text-white`}>{after.title}</h2>
          <ol className="mt-10 grid gap-4 lg:grid-cols-3">
            {after.steps.map((step, index) => (
              <li
                className={`rounded-[0.875rem] border-t-4 bg-[#0B2142] p-7 ${stageAccents[index].border}`}
                key={step.code}
              >
                <h3 className={`${label} ${stageAccents[index].text}`}>
                  {step.code} · {step.name}
                </h3>
                <p className="mt-3 text-base leading-[1.55] text-[#DCE7F4]">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-[54rem] text-sm leading-[1.55] text-[#8EA5C3]">
            {after.disclaimer}
          </p>
          <p className="mt-6 text-base leading-[1.55] text-[#DCE7F4]">
            {after.article.text}{" "}
            <Link
              className={`font-semibold text-[#9ECE03]! underline! underline-offset-4 hover:text-white! ${focus}`}
              href={after.article.href}
            >
              {after.article.label}
            </Link>
          </p>
          <h3 className={`${label} mt-12 text-[#8EA5C3]`}>{after.cycleLabel}</h3>
          <ol className="mt-4 flex flex-wrap gap-2.5">
            {after.cycle.map((step, index) => (
              <li
                className={`rounded-full border px-[1.125rem] py-2 text-sm font-semibold ${
                  index === 0
                    ? "border-[#9ECE03] bg-[#9ECE03] text-[#031837]"
                    : "border-[#3A8BFE] text-white"
                }`}
                key={step}
              >
                {index + 1} · {step}
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-[#14294A] pt-10">
            <p className={`${display} text-[1.375rem] leading-[1.3] text-white lg:text-2xl`}>
              {after.closing}
            </p>
            <Link className={pillPrimary} href={after.href}>
              {after.cta}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// SVG text is sized larger on narrow screens, where the drawing shrinks.
const drawingText = "text-[18px] sm:text-[13px]";

function PhotoDrawing({ labels }: { labels: EfiCopy["time"]["photo"] }) {
  const layers = [
    { color: "#3A8BFE", height: 40, y: 15 },
    { color: "#9ECE03", height: 26, y: 55 },
    { color: "#00A1C6", height: 30, y: 81 },
  ];
  return (
    <svg
      aria-label={labels.description}
      className={`mt-4 h-auto w-full ${drawingText}`}
      role="img"
      viewBox="0 0 400 124"
    >
      <text dominantBaseline="middle" fill="#5A6A84" x="20" y="63">
        {labels.hour}
      </text>
      {layers.map((layer, index) => (
        <g key={layer.color}>
          <rect fill={layer.color} height={layer.height} width="100" x="150" y={layer.y} />
          <text dominantBaseline="middle" fill="#2A3954" x="264" y={layer.y + layer.height / 2 + 1}>
            {labels.layers[index]}
          </text>
        </g>
      ))}
    </svg>
  );
}

// Twelve months from July to June, so Costa Rica's dry season (December to
// April) reads as one stretch, with the reservoir lowest at its end.
function FilmDrawing({ labels }: { labels: EfiCopy["time"]["film"] }) {
  return (
    <svg
      aria-label={labels.description}
      className={`mt-4 h-auto w-full ${drawingText}`}
      role="img"
      viewBox="0 0 400 124"
    >
      <rect fill="#14294A" height="96" width="158" x="168" y="6" />
      <text fill="#8EA5C3" textAnchor="end" x="318" y="24">
        {labels.drySeason}
      </text>
      <path
        d="M10 62 C50 50 90 30 130 26 C160 24 175 32 200 46 C245 70 285 90 326 92 C350 92 372 80 390 66"
        fill="none"
        stroke="#00C7F5"
        strokeWidth="3"
      />
      <path d="M10 102 H390" stroke="#2C4468" />
      <text fill="#00C7F5" x="10" y="84">
        {labels.level}
      </text>
      <text fill="#8EA5C3" x="10" y="119">
        {labels.months[0]}
      </text>
      <text fill="#8EA5C3" textAnchor="end" x="390" y="119">
        {labels.months[1]}
      </text>
    </svg>
  );
}
