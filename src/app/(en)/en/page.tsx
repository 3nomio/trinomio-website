import type { Metadata } from "next";
import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/components/HomePage";
import { homeEn } from "@/lib/home";
import { getEnglishInsights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Trinomio | ESG–Energy Finance",
  description:
    "Using your own company's data, we measure what every resource in your power system is worth, what a bad year costs you, and which investment or contract would lower it.",
};

export default function EnglishHome() {
  return (
    <>
      <EnglishMicroNav active="home" />
      <HomePage copy={homeEn} insights={getEnglishInsights()} locale="en" />
      <Footer locale="en" />
    </>
  );
}
