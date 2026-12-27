import { Logo } from "@/components/Logo";
import Link from "next/link";

type EnglishNavKey =
  | "home"
  | "about"
  | "opportunity"
  | "3labs"
  | "efi"
  | "enterprises"
  | "insights"
  | "contact"
  | "synthesis";

type EnglishMicroNavProps = {
  active?: EnglishNavKey;
};

// Seven tabs, mirroring the Spanish navigation. "Transition" keeps the
// existing /en/costa-rica-opportunity URL; Synthesis lives in the footer.
const englishNav: readonly { key: EnglishNavKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "/en" },
  { key: "opportunity", label: "Transition", href: "/en/costa-rica-opportunity" },
  { key: "3labs", label: "3Labs", href: "/en/3labs" },
  { key: "efi", label: "EFI", href: "/en/efi" },
  { key: "enterprises", label: "Enterprises", href: "/en/enterprises" },
  { key: "insights", label: "Insights", href: "/en/insights" },
  { key: "contact", label: "Contact", href: "/en/contact" },
];

const linkClass =
  "border border-white/10 bg-white/[0.035] px-3 py-2 transition hover:border-trinomio-cyan/45 hover:text-trinomio-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trinomio-cyan aria-[current=page]:border-trinomio-cyan/40 aria-[current=page]:bg-white/[0.075] aria-[current=page]:text-white";

export function EnglishMicroNav({ active = "home" }: EnglishMicroNavProps) {
  return (
    <header className="relative z-20 border-b border-white/10 bg-trinomio-navy-deep/82 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Logo
          ariaCurrent={active === "home" ? "page" : undefined}
          className="shrink-0 px-2.5 py-2"
          href="/en"
          imageClassName="h-auto w-[132px] max-w-full object-contain sm:w-[148px]"
          variant="compact"
          priority
        />
        <nav
          aria-label="English navigation"
          className="flex flex-wrap items-center gap-2 text-sm text-[#E2E6E9]/90"
        >
          {englishNav.map((item) => (
            <Link
              aria-current={active === item.key ? "page" : undefined}
              className={linkClass}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <Link className={linkClass} href="/es" hrefLang="es" lang="es">
            Español
          </Link>
        </nav>
      </div>
    </header>
  );
}
