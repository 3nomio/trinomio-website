import { EfiFramework } from "@/components/EfiFramework";
import { EfiSolution } from "@/components/EfiSolution";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollNavigation } from "@/components/ScrollNavigation";
import { spanishNav } from "@/lib/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EFI — Energy Finance Integration | Trinomio",
  description:
    "EFI — Energy Finance Integration transforma oportunidades energéticas en activos y carteras evaluables, comparables y estructurables para el capital: descubrir, separar y normalizar, estructurar y transferir.",
};

export default function SpanishEfiPage() {
  return (
    <>
      <Header navItems={spanishNav} />
      <main>
        <ScrollNavigation indexLabel="↑ Subir" menuHref="/es" menuLabel="← Volver" />
        <EfiFramework />
        <EfiSolution locale="es" variant="application" />
      </main>
      <Footer />
    </>
  );
}
