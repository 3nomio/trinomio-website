import { brandFonts } from "@/app/fonts";
import { spanishSecondaryLinks } from "@/lib/navigation";
import Link from "next/link";

type FooterProps = {
  locale?: "es" | "en";
};

const englishFooterLinks = [{ label: "Contact", href: "/en/contact" }] as const;

export function Footer({ locale = "es" }: FooterProps) {
  const isEnglish = locale === "en";
  const links = isEnglish ? englishFooterLinks : spanishSecondaryLinks;

  return (
    <footer
      className={`${brandFonts} border-t border-[#14294A] bg-[#031837] px-[6%] py-8 [font-family:var(--font-brand-sans)]`}
    >
      <div className="mx-auto flex w-full max-w-[75rem] flex-col gap-x-8 gap-y-2 text-sm text-[#8EA5C3] sm:flex-row sm:items-center sm:justify-between">
        <p>Trinomio | ESG–Energy Finance · www.3nomio.com</p>
        <nav
          aria-label={isEnglish ? "More from Trinomio" : "Más de Trinomio"}
          className="flex flex-wrap gap-x-6"
        >
          {links.map((link) => (
            <Link
              className="inline-flex min-h-11 items-center text-[#BED2E9]! transition duration-200 hover:text-white! focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C7F5]"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
