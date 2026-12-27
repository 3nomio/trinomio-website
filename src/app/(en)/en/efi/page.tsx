import type { Metadata } from "next";
import { EfiPage } from "@/components/EfiPage";
import { EnglishMicroNav } from "@/components/EnglishMicroNav";
import { Footer } from "@/components/Footer";
import { efiEn } from "@/lib/efi";

export const metadata: Metadata = {
  title: "EFI — Energy Finance Integration | Trinomio",
  description:
    "EFI discovers whether, when, where and how added flexibility lowers the cost of your whole energy portfolio. It answers five questions before you invest.",
};

export default function EnglishEfiPage() {
  return (
    <>
      <EnglishMicroNav active="efi" />
      <EfiPage copy={efiEn} />
      <Footer locale="en" />
    </>
  );
}
