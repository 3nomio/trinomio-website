import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Trinomio | Energy → Firm ← Capital",
  description:
    "Value moves. Trinomio anticipates the forces reshaping the economy, demonstrates and structures energy value, and incubates enterprises able to capture it.",
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
