import { BridgeDiagram, type BridgeLabels } from "@/components/BridgeDiagram";

const labels: BridgeLabels = {
  description:
    "Un puente entre la orilla de la energía y la del capital: tres tramos, descubrir, evaluar y estructurar, sostenidos por un pilar central, la firma, con EFI. A bridge between the energy shore and the capital shore, in three spans: discover, evaluate and structure, held up by a central pillar, the firm, with EFI.",
  shores: [
    {
      label: "Energía · Energy",
      shortLabel: "Energía",
      title: "El menor costo posible",
      note: "The lowest possible cost",
    },
    {
      label: "Capital",
      shortLabel: "Capital",
      title: "Un riesgo que se mide",
      note: "A risk that can be measured",
    },
  ],
  noteLang: "en",
  firm: "THE FIRM",
  firmNote: "sostiene el cruce",
  d1: "D1 Descubrir · Discover",
  d2: ["D2 Evaluar", "Evaluate"],
  d3: "D3 Estructurar · Structure",
  spans: ["D1 Descubrir · Discover", "D2 Evaluar · Evaluate", "D3 Estructurar · Structure"],
};

export function LanguageGatewayDiagram() {
  return (
    <figure className="mt-6 w-full max-w-lg lg:mt-14 lg:max-w-[72.5rem]">
      <p className="text-center text-[1.0625rem] font-bold leading-7 text-white [font-family:var(--font-brand-display)]">
        Un mismo número, dos orillas{" "}
        <span
          className="block text-[0.9375rem] font-normal text-[#8EA5C3] [font-family:var(--font-brand-sans)] sm:inline"
          lang="en"
        >
          <span aria-hidden="true" className="hidden sm:inline">
            ·{" "}
          </span>
          One number, two shores
        </span>
      </p>
      <BridgeDiagram labels={labels} />
    </figure>
  );
}
