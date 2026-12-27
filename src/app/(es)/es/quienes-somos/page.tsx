import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { aboutEs } from "@/lib/about";
import { spanishNav } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Quiénes somos | Trinomio",
  description:
    "Nacimos en el mercado de capitales. Llevamos una inversión de energía desde el diagnóstico del portafolio hasta donde el capital la puede financiar.",
};

export default function QuienesSomosPage() {
  return (
    <>
      <Header navItems={spanishNav} />
      <AboutPage copy={aboutEs} />
      <Footer />
    </>
  );
}
