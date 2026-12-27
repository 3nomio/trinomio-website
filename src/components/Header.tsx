"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { usePathname } from "next/navigation";

type HeaderProps = {
  navItems: readonly { label: string; href: string }[];
};

// "/es" only matches itself, so "Inicio" is not marked active on every page.
function isActivePath(pathname: string, href: string) {
  return pathname === href || (href !== "/es" && pathname.startsWith(`${href}/`));
}

export function Header({ navItems }: HeaderProps) {
  const pathname = usePathname();

  return (
    <SiteHeader
      homeHref="/es"
      homeLabel="Trinomio, inicio"
      items={navItems.map((item) => ({ ...item, active: isActivePath(pathname, item.href) }))}
      language={{ label: "English", href: "/en", lang: "en" }}
      navLabel="Navegación principal"
    />
  );
}
