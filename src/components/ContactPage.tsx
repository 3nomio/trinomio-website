import { brandFonts } from "@/app/fonts";
import { container, display, Eyebrow, focus, h2, lightCard } from "@/components/BrandUi";
import { ContactForm } from "@/components/ContactForm";
import { contactEmail, type ContactCopy } from "@/lib/contact";

// Body of /es/contacto and /en/contact. All text comes from src/lib/contact.ts.

const pathAccents = [
  { border: "border-[#9ECE03]", text: "text-[#9ECE03]" },
  { border: "border-[#005DCC]", text: "text-[#005DCC]" },
  { border: "border-[#00A1C6]", text: "text-[#007899]" },
] as const;

export function ContactPage({ copy }: { copy: ContactCopy }) {
  const { hero, paths, synthesis, write } = copy;

  return (
    <main
      className={`${brandFonts} bg-[#F4F6F9] text-[#2A3954] [font-family:var(--font-brand-sans)]`}
    >
      <section className="bg-[#031837] px-[6%] pb-14 pt-14 lg:pb-[4.5rem] lg:pt-16">
        <div className={container}>
          <Eyebrow tone="lime">{hero.eyebrow}</Eyebrow>
          <h1
            className={`${display} max-w-[54rem] text-[2rem] leading-[1.12] text-white sm:text-[2.5rem] lg:text-5xl`}
          >
            {hero.title}
          </h1>
          <p className="mt-5 max-w-[44rem] text-lg leading-[1.5] text-[#BED2E9]">{hero.text}</p>
        </div>
      </section>

      <section className="px-[6%] pb-12 pt-14 lg:scroll-mt-5 lg:pt-[4.5rem]" id="rutas">
        <ol className={`${container} grid gap-5 lg:grid-cols-3`}>
          {paths.map((path, index) => {
            const accent = pathAccents[index];
            const dark = index === 0;
            return (
              <li
                className={`flex flex-col border-t-4 p-7 lg:p-8 ${accent.border} ${dark ? "rounded-[0.875rem] bg-[#031837]" : lightCard}`}
                key={path.title}
              >
                <p aria-hidden="true" className={`${display} text-[2.125rem] leading-none ${accent.text}`}>
                  0{index + 1}
                </p>
                <h2
                  className={`${display} mt-4 text-[1.375rem] leading-[1.3] ${dark ? "text-white" : "text-[#031837]"}`}
                >
                  {path.title}
                </h2>
                <p className={`mt-3.5 text-base leading-[1.55] ${dark ? "text-[#BED2E9]" : ""}`}>
                  {path.text}
                </p>
                <p
                  className={`mt-auto pt-5 text-[0.9375rem] font-semibold leading-[1.5] ${dark ? "text-white" : "text-[#031837]"}`}
                >
                  {path.step}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="px-[6%] pb-12 scroll-mt-6 lg:scroll-mt-24" id={synthesis.id}>
        <div className={`${container} rounded-[1.125rem] bg-[#EDF1F7] p-7 lg:p-11`}>
          <Eyebrow>{synthesis.eyebrow}</Eyebrow>
          <h2 className={`${h2} text-[#031837]`}>{synthesis.title}</h2>
          <p className="mt-3 max-w-[44rem] text-[1.0625rem] leading-[1.55]">{synthesis.text}</p>
          <dl className="mt-8 grid gap-x-10 gap-y-7 border-t border-[#C7D1DE] pt-8 sm:grid-cols-2">
            {synthesis.items.map((item) => (
              <div key={item.title}>
                <dt className={`${display} text-lg text-[#031837]`}>{item.title}</dt>
                <dd className="mt-2 text-base leading-[1.6]">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-[6%] pb-16 lg:pb-[5.5rem]">
        <div className={`${container} ${lightCard} grid gap-9 p-7 lg:grid-cols-[1fr_1.35fr] lg:gap-12 lg:p-11`}>
          <div>
            <h2 className={`${h2} text-[#031837]`}>{write.title}</h2>
            <p className="mt-3 text-base leading-[1.55]">{write.text}</p>
            <a
              className={`mt-4 inline-flex min-h-11 items-center text-lg font-semibold text-[#005DCC]! underline! underline-offset-4 hover:text-[#031837]! ${focus}`}
              href={`mailto:${contactEmail}`}
            >
              {contactEmail}
            </a>
            <p className="mt-5 text-sm text-[#5A6A84]">{write.motto}</p>
          </div>
          <ContactForm copy={write.form} />
        </div>
      </section>
    </main>
  );
}
