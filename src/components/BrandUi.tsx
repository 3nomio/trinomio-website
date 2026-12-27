import type { ReactNode } from "react";

// Shared look of the redesigned pages (home, Quiénes somos / About).
// Link colours carry `!` because globals.css sets an unlayered `a { color: inherit }`.

export const display = "[font-family:var(--font-brand-display)] font-bold";
export const h2 = `${display} text-[1.75rem] leading-[1.17] sm:text-[2rem] lg:text-[2.375rem]`;
export const container = "mx-auto w-full max-w-[75rem]";
export const section = "px-[6%] py-16 lg:py-24";
export const lightCard = "rounded-[0.875rem] bg-[#FBFCFD] shadow-[0_1px_3px_rgba(3,24,55,0.08)]";
export const label = "text-[0.8125rem] font-semibold uppercase tracking-[0.12em]";
export const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A1C6]";

const pill = `inline-flex min-h-[3.25rem] items-center justify-center rounded-full border px-7 py-3 text-center text-base font-semibold transition duration-200 ${focus}`;
export const pillPrimary = `${pill} border-transparent bg-[#9ECE03] text-[#031837]! hover:bg-[#B4E31A]`;
export const pillOutline = `${pill} border-[#3A8BFE] text-white! hover:bg-[#3A8BFE]/20`;

export function Eyebrow({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: "blue" | "lime";
}) {
  return (
    <p
      className={`mb-3.5 text-sm font-semibold uppercase tracking-[0.12em] ${tone === "lime" ? "text-[#9ECE03]" : "text-[#005DCC]"}`}
    >
      {children}
    </p>
  );
}
