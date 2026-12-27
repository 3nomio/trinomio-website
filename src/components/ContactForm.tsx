"use client";

import type { FormEvent } from "react";
import { focus, pillPrimary } from "@/components/BrandUi";
import { contactEmail, type ContactFormCopy } from "@/lib/contact";

const field =
  "w-full rounded-[0.625rem] border border-[#8EA5C3] bg-white px-3.5 text-base text-[#031837] focus-visible:border-[#005DCC]";
const fieldLabel = "grid gap-1.5 text-sm font-semibold text-[#031837]";

// The site stores and sends nothing: the form opens the visitor's own email
// program with the message written.
export function ContactForm({ copy }: { copy: ContactFormCopy }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const organization = value("organization");
    const body = [
      value("message"),
      "",
      value("name"),
      ...(organization ? [organization] : []),
    ].join("\r\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
      <label className={fieldLabel}>
        {copy.name}
        <input autoComplete="name" className={`${field} h-12 ${focus}`} name="name" required type="text" />
      </label>
      <label className={fieldLabel}>
        {copy.organization}
        <input
          autoComplete="organization"
          className={`${field} h-12 ${focus}`}
          name="organization"
          type="text"
        />
      </label>
      <label className={`${fieldLabel} sm:col-span-2`}>
        {copy.message}
        <textarea className={`${field} min-h-32 py-3 ${focus}`} maxLength={1200} name="message" required />
      </label>
      <div className="grid justify-items-start gap-3 sm:col-span-2">
        <button className={`${pillPrimary} cursor-pointer`} type="submit">
          {copy.button}
        </button>
        <p className="text-sm leading-[1.55] text-[#5A6A84]">{copy.hint}</p>
      </div>
    </form>
  );
}
