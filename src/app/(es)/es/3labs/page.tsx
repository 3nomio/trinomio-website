import { DiagramNavigation, RelatedFrameworks } from "@/components/ContextualNavigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollNavigation } from "@/components/ScrollNavigation";
import { ThreeLabsMethod } from "@/components/ThreeLabsMethod";
import { ValueForces } from "@/components/ValueForces";
import { frameworkLinks, primaryLoopLinks, spanishNav } from "@/lib/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3Labs — Prospectiva sectorial | Trinomio",
  description:
    "3Labs anticipa hacia dónde se mueve el valor: geopolítica, tecnología, regulación y clima, leídas con Sentir, Dimensionar y Transformar.",
};

export default function ThreeLabsPage() {
  return (
    <>
      <Header navItems={spanishNav} />
      <main>
        <ScrollNavigation indexLabel="↑ Subir" menuHref="/es" menuLabel="← Volver" />
        <ThreeLabsMethod
          afterHero={<ValueForces />}
          afterDiagram={<DiagramNavigation links={frameworkLinks.labs} />}
          afterPractice={<RelatedFrameworks links={primaryLoopLinks} />}
          locale="es"
        />
      </main>
      <Footer />
    </>
  );
}
