import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { contactEs } from "@/lib/contact";
import { spanishNav } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Contacto | Trinomio",
  description:
    "Tres caminos, una misma conversación: entender su portafolio de energía antes de decidir. Escríbanos a oscar@3nomio.com.",
};

export default function SpanishContactPage() {
  return (
    <>
      <Header navItems={spanishNav} />
      <ContactPage copy={contactEs} />
      <Footer />
    </>
  );
}
