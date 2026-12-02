import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { ScrollNavigation } from "@/components/ScrollNavigation";
import { ThreeLabsMethod } from "@/components/ThreeLabsMethod";
import { ValueForces } from "@/components/ValueForces";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3Labs — Sector foresight | Trinomio",
  description:
    "3Labs anticipates where value is moving: geopolitics, technology, regulation and climate, read through Sense, Size and Transform.",
};

export default function EnglishThreeLabsPage() {
  return (
    <>
      <EnglishMicroNav active="3labs" />
      <main>
        <ScrollNavigation
          ariaLabel="Quick navigation"
          indexLabel="↑ Back to top"
          menuHref="/en"
          menuLabel="← Home"
        />
        <ThreeLabsMethod afterHero={<ValueForces locale="en" />} locale="en" />
      </main>
      <Footer locale="en" />
    </>
  );
}
