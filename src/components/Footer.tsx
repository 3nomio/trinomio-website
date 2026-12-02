import { Logo } from "@/components/Logo";
import { spanishSecondaryLinks } from "@/lib/navigation";
import Link from "next/link";

type FooterProps = {
  locale?: "es" | "en";
};

export function Footer({ locale = "es" }: FooterProps) {
  const isEnglish = locale === "en";

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-trinomio-navy-deep px-5 py-10 sm:px-8">
      <div className="orbital-field absolute -right-28 -top-36 size-80 rounded-full opacity-18" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-5 text-sm text-[#E2E6E9]/72 sm:flex-row sm:items-center sm:justify-between">
        <Logo
          className="rounded-full bg-white/[0.03] p-1.5 ring-1 ring-white/10"
          href={isEnglish ? "/en" : "/es"}
          imageClassName="h-7 w-auto"
          variant="compact"
        />
        <div className="flex flex-col gap-3 sm:items-end">
          <p className="uppercase tracking-[0.18em]">
            {isEnglish ? "Energy" : "Energía"}{" "}
            <span className="text-trinomio-cyan">→</span>{" "}
            {isEnglish ? "Firm" : "Empresa"}{" "}
            <span className="text-trinomio-cyan">←</span>{" "}
            Capital
          </p>
          {isEnglish ? (
            <Link
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E2E6E9]/68 transition hover:text-trinomio-cyan-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trinomio-cyan"
              href="/en/synthesis"
            >
              Synthesis
            </Link>
          ) : (
            <nav
              aria-label="Más sobre Trinomio"
              className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end"
            >
              {spanishSecondaryLinks.map((link) => (
                <Link
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E2E6E9]/68 transition hover:text-trinomio-cyan-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trinomio-cyan"
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
