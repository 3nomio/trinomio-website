import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { contactEn } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact | Trinomio",
  description:
    "Three paths, one conversation: understanding your energy portfolio before you decide. Write to us at oscar@3nomio.com.",
};

export default function EnglishContactPage() {
  return (
    <>
      <EnglishMicroNav active="contact" />
      <ContactPage copy={contactEn} />
      <Footer locale="en" />
    </>
  );
}
