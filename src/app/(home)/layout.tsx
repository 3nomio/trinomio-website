import type { Metadata } from "next";
import { brandFonts } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Trinomio | ESG–Energy Finance",
  description:
    "Medimos cuánto vale cada recurso de su sistema eléctrico, y lo convertimos en inversiones que el capital puede financiar. We measure what every resource in your power system is worth, and turn it into investments that capital can finance.",
};

export default function HomeRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={brandFonts} lang="es">
      <body>{children}</body>
    </html>
  );
}
