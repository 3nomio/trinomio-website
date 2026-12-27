import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";
import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { aboutEn } from "@/lib/about";

export const metadata: Metadata = {
  title: "Who We Are | Trinomio",
  description:
    "We were born in the capital markets. We take an energy investment from the portfolio diagnosis to the point where capital can finance it.",
};

export default function EnglishAboutPage() {
  return (
    <>
      <EnglishMicroNav active="about" />
      <AboutPage copy={aboutEn} />
      <Footer locale="en" />
    </>
  );
}
