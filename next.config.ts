import type { NextConfig } from "next";

// Pages retired in the five-tab redesign (December 2026) and where they now lead.
const retiredPages = [
  ["/es/transicion", "/es"],
  ["/es/3labs", "/es/efi"],
  ["/es/energia-empresa-capital", "/es"],
  ["/es/sector-energetico", "/es/efi"],
  ["/es/sintesis", "/es/contacto#sintesis"],
  ["/es/sobre-trinomio", "/es/quienes-somos"],
  ["/en/costa-rica-opportunity", "/en"],
  ["/en/3labs", "/en/efi"],
  ["/en/enterprises", "/en"],
  ["/en/synthesis", "/en/contact#synthesis"],
] as const;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return retiredPages.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
