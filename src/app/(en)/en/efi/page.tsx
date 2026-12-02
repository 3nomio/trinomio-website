import { EfiFramework } from "@/components/EfiFramework";
import { EfiSolution } from "@/components/EfiSolution";
import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { ScrollNavigation } from "@/components/ScrollNavigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EFI — Energy Finance Integration | Trinomio",
  description:
    "EFI — Energy Finance Integration turns energy opportunities into assets and portfolios that capital can evaluate, compare and structure: discover, separate and normalize, structure and transfer.",
};

export default function EnglishEfiPage() {
  return (
    <>
      <EnglishMicroNav active="efi" />
      <main>
        <ScrollNavigation
          ariaLabel="Quick navigation"
          indexLabel="↑ Back to top"
          menuHref="/en"
          menuLabel="← Home"
        />
        <EfiFramework locale="en" />
        <EfiSolution locale="en" variant="application" />
      </main>
      <Footer locale="en" />
    </>
  );
}
