import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Trinomio | Energía → Empresa ← Capital",
  description:
    "El valor se mueve. Trinomio anticipa las fuerzas que transforman la economía, demuestra y estructura el valor energético e incuba empresas capaces de capturarlo.",
};

export default function SpanishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
