import Image from "next/image";
import Link from "next/link";
import { brandFonts } from "@/app/fonts";
import { TRINOMIO_LOGO_COMPACT_SRC } from "@/components/Logo";

export type SiteHeaderItem = { label: string; href: string; active: boolean };

type SiteHeaderProps = {
  /** The last item, Contact, is drawn as a button. */
  items: readonly SiteHeaderItem[];
  homeHref: string;
  homeLabel: string;
  navLabel: string;
  language: { label: string; href: string; lang: "es" | "en" };
};

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C7F5]";
const tab = `inline-flex min-h-11 items-center border-b-2 text-[0.9375rem] font-semibold transition duration-200 ${focus}`;

// Header of every page except the language gateway.
export function SiteHeader({ homeHref, homeLabel, items, language, navLabel }: SiteHeaderProps) {
  return (
    <header
      className={`${brandFonts} relative z-20 border-b border-[#14294A] bg-[#031837] px-[6%] [font-family:var(--font-brand-sans)] lg:sticky lg:top-0`}
    >
      <div className="mx-auto flex w-full max-w-[75rem] flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3 lg:min-h-[4.75rem] lg:flex-nowrap">
        <Link aria-label={homeLabel} className={`inline-flex min-h-11 items-center ${focus}`} href={homeHref}>
          <Image
            alt="Trinomio"
            className="h-7 w-auto"
            height={275}
            priority
            src={TRINOMIO_LOGO_COMPACT_SRC}
            unoptimized
            width={1610}
          />
        </Link>
        <nav
          aria-label={navLabel}
          className="order-3 flex w-full flex-wrap items-center gap-x-5 gap-y-1 lg:order-none lg:ml-auto lg:w-auto lg:gap-x-8"
        >
          {items.map((item, index) => (
            <Link
              aria-current={item.active ? "page" : undefined}
              className={
                index === items.length - 1
                  ? `inline-flex min-h-11 items-center rounded-full bg-[#9ECE03] px-5 text-[0.9375rem] font-semibold text-[#031837]! transition duration-200 hover:bg-[#B4E31A] ${focus}`
                  : `${tab} ${
                      item.active
                        ? "border-[#9ECE03] text-white!"
                        : "border-transparent text-[#BED2E9]! hover:text-white!"
                    }`
              }
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          className={`inline-flex min-h-11 items-center text-sm font-semibold text-[#8EA5C3]! transition duration-200 hover:text-white! ${focus}`}
          href={language.href}
          hrefLang={language.lang}
          lang={language.lang}
        >
          {language.label}
        </Link>
      </div>
    </header>
  );
}
