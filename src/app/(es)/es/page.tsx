import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomePage } from "@/components/HomePage";
import { homeEs } from "@/lib/home";
import { getSpanishInsights } from "@/lib/insights";
import { spanishNav } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Trinomio | ESG–Energy Finance",
  description:
    "Con los datos de su propia empresa medimos cuánto vale cada recurso de su sistema eléctrico, cuánto le cuesta un año malo y qué inversión o contrato lo bajaría.",
};

export default function SpanishHome() {
  return (
    <>
      <Header navItems={spanishNav} />
      <HomePage copy={homeEs} insights={getSpanishInsights()} locale="es" />
      <Footer />
    </>
  );
}
