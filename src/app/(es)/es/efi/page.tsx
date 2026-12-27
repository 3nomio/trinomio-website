import type { Metadata } from "next";
import { EfiPage } from "@/components/EfiPage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { efiEs } from "@/lib/efi";
import { spanishNav } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "EFI — Energy Finance Integration | Trinomio",
  description:
    "EFI descubre si, cuándo, dónde y cómo una flexibilidad adicional baja el costo de todo su portafolio de energía. Responde cinco preguntas antes de invertir.",
};

export default function SpanishEfiPage() {
  return (
    <>
      <Header navItems={spanishNav} />
      <EfiPage copy={efiEs} />
      <Footer />
    </>
  );
}
