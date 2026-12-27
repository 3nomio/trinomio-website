import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";

const gatewaySans = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-gateway-sans",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const gatewayDisplay = localFont({
  src: "../fonts/montserrat-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-gateway-display",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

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
    <html className={`${gatewaySans.variable} ${gatewayDisplay.variable}`} lang="es">
      <body>{children}</body>
    </html>
  );
}
