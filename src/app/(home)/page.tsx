import Image from "next/image";
import Link from "next/link";
import { LanguageGatewayDiagram } from "@/components/LanguageGatewayDiagram";
import { TRINOMIO_LOGO_SRC } from "@/components/Logo";

const headingClass =
  "[font-family:var(--font-gateway-display)] text-2xl font-bold leading-[1.22] text-white lg:text-[1.875rem]";
const eyebrowClass = "mb-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.12em]";
const audienceClass = "mt-[1.125rem] text-[1.0625rem] leading-[1.55] text-[#BED2E9]";
const buttonClass =
  "inline-flex min-h-[3.25rem] items-center justify-center rounded-full border px-[1.875rem] text-base font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C7F5]";
const shortcutClass =
  "inline-flex min-h-11 items-center px-4 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00C7F5]";

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-[radial-gradient(circle_at_50%_30%,#0B2142_0%,#031837_62%)] px-[6%] pb-12 pt-10 [font-family:var(--font-gateway-sans)] lg:pt-14">
      <Image
        alt="Trinomio | ESG–Energy Finance"
        className="h-11 w-auto"
        height={355}
        priority
        src={TRINOMIO_LOGO_SRC}
        unoptimized
        width={1610}
      />

      <nav
        aria-label="Seleccionar idioma / Choose language"
        className="mt-4 flex items-center text-[0.9375rem] font-semibold lg:hidden"
      >
        <Link className={`${shortcutClass} text-[#9ECE03]!`} href="/es">
          Español
        </Link>
        <span aria-hidden="true" className="text-[#8EA5C3]">
          ·
        </span>
        <Link className={`${shortcutClass} text-[#00C7F5]!`} href="/en" lang="en">
          English
        </Link>
      </nav>

      <LanguageGatewayDiagram />

      <div className="mt-12 grid w-full max-w-lg lg:mt-[3.75rem] lg:max-w-[72.5rem] lg:grid-cols-2">
        <section
          className="flex flex-col items-start border-b border-[#14294A] pb-10 lg:border-b-0 lg:border-r lg:py-2 lg:pr-14"
          lang="es"
        >
          <p className={`${eyebrowClass} text-[#9ECE03]`}>Español</p>
          <h1 className={headingClass}>
            Medimos cuánto vale cada recurso de su sistema eléctrico, y lo convertimos en
            inversiones que el capital puede financiar.
          </h1>
          <p className={`${audienceClass} mb-7`}>
            Para distribuidoras, cooperativas y el capital que las financia.
          </p>
          <Link
            className={`${buttonClass} mt-auto border-transparent bg-[#9ECE03] text-[#031837]! hover:bg-[#B4E31A]`}
            href="/es"
          >
            Entrar en español
          </Link>
        </section>

        <section
          className="flex flex-col items-start pt-10 lg:py-2 lg:pl-14"
          lang="en"
        >
          <p className={`${eyebrowClass} text-[#00C7F5]`}>English</p>
          <h2 className={headingClass}>
            We measure what every resource in your power system is worth, and turn it into
            investments that capital can finance.
          </h2>
          <p className={`${audienceClass} mb-7`}>
            For distribution utilities, cooperatives and the capital that funds them.
          </p>
          <Link
            className={`${buttonClass} mt-auto border-[#3A8BFE] text-white! hover:bg-[#3A8BFE]/20`}
            href="/en"
          >
            Enter in English
          </Link>
        </section>
      </div>

      <p className="mt-14 text-center text-[0.9375rem] leading-6 text-[#8EA5C3] lg:mt-16">
        <span className="block sm:inline">Antes de invertir, comprender.</span>{" "}
        <span aria-hidden="true" className="hidden text-[#3A5478] sm:inline">
          ·
        </span>{" "}
        <span className="block sm:inline" lang="en">
          Understand before you invest.
        </span>
      </p>
    </main>
  );
}
