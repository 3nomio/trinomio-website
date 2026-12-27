import { SiteHeader } from "@/components/SiteHeader";

// "opportunity", "3labs", "enterprises" and "synthesis" belong to retired pages
// that redirect (see next.config.ts); they match no tab.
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

// Five tabs, mirroring the Spanish navigation.
const englishNav: readonly { key: EnglishNavKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "/en" },
  { key: "efi", label: "EFI", href: "/en/efi" },
  { key: "about", label: "Who we are", href: "/en/about" },
  { key: "insights", label: "Insights", href: "/en/insights" },
  { key: "contact", label: "Contact", href: "/en/contact" },
];

export function EnglishMicroNav({ active = "home" }: EnglishMicroNavProps) {
  return (
    <SiteHeader
      homeHref="/en"
      homeLabel="Trinomio, home"
      items={englishNav.map(({ href, key, label }) => ({ href, label, active: key === active }))}
      language={{ label: "Español", href: "/es", lang: "es" }}
      navLabel="Main navigation"
    />
  );
}
