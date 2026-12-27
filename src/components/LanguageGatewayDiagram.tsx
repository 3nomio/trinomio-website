// Language gateway bridge: energy shore, capital shore, three spans (D1–D3) and
// the firm as the central pillar. The wide drawing is used from `lg` up; below
// that, a compact drawing carries only short labels and the rest is HTML text.

const COLOR = {
  energy: "#00A1C6",
  energyText: "#00C7F5",
  capital: "#3A8BFE",
  firm: "#9ECE03",
  white: "#FFFFFF",
  muted: "#8EA5C3",
  navy: "#031837",
  shore: "#0B2142",
  pillar: "#14294A",
} as const;

const DISPLAY = "var(--font-gateway-display)";

const DESCRIPTION =
  "Un puente entre la orilla de la energía y la del capital: tres tramos, descubrir, evaluar y estructurar, sostenidos por un pilar central, la firma, con EFI. A bridge between the energy shore and the capital shore, in three spans: discover, evaluate and structure, held up by a central pillar, the firm, with EFI.";

const shores = [
  {
    color: COLOR.energyText,
    label: "Energía · Energy",
    es: "El menor costo posible",
    en: "The lowest possible cost",
  },
  {
    color: COLOR.capital,
    label: "Capital",
    es: "Un riesgo que se mide",
    en: "A risk that can be measured",
  },
] as const;

const spans = [
  { color: COLOR.energy, code: "D1", es: "Descubrir", en: "Discover" },
  { color: COLOR.white, code: "D2", es: "Evaluar", en: "Evaluate" },
  { color: COLOR.capital, code: "D3", es: "Estructurar", en: "Structure" },
] as const;

const WIDE_HANGERS = [270, 310, 350, 390, 430, 710, 750, 790, 830, 870, 910];
const COMPACT_HANGERS = [100, 114, 128, 232, 246, 260];

// Height of a parabolic arch that rises `rise` above `base` at `center`.
function archY(x: number, center: number, half: number, base: number, rise: number) {
  return Number((base - rise * (1 - ((x - center) / half) ** 2)).toFixed(1));
}

export function LanguageGatewayDiagram() {
  return (
    <figure className="mt-10 w-full max-w-lg lg:mt-14 lg:max-w-[72.5rem]">
      <p className="text-center text-[1.0625rem] font-bold leading-7 text-white [font-family:var(--font-gateway-display)]">
        Un mismo número, dos orillas{" "}
        <span
          className="block text-[0.9375rem] font-normal text-[#8EA5C3] [font-family:var(--font-gateway-sans)] sm:inline"
          lang="en"
        >
          <span aria-hidden="true" className="hidden sm:inline">
            ·{" "}
          </span>
          One number, two shores
        </span>
      </p>
      <WideBridge />
      <CompactBridge />
    </figure>
  );
}

function WideBridge() {
  return (
    <svg
      aria-label={DESCRIPTION}
      className="mt-2 hidden h-auto w-full lg:block"
      role="img"
      viewBox="0 48 1160 262"
    >
      <rect fill={COLOR.shore} height="40" width="696" x="232" y="268" />
      <path
        d="M240 280 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 M680 280 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0"
        fill="none"
        stroke={COLOR.pillar}
        strokeWidth="2"
      />
      {shores.map((shore, index) => {
        const x = index === 0 ? 1 : 930;
        const center = index === 0 ? 115 : 1045;
        return (
          <g key={shore.label} textAnchor="middle">
            <rect
              fill={COLOR.shore}
              height="168"
              stroke={index === 0 ? COLOR.energy : COLOR.capital}
              strokeOpacity="0.7"
              strokeWidth="1.5"
              width="229"
              x={x}
              y="140"
            />
            <text fill={shore.color} fontSize="13" fontWeight="600" letterSpacing="2" x={center} y="188">
              {shore.label.toUpperCase()}
            </text>
            <text fill={COLOR.white} fontFamily={DISPLAY} fontSize="17" fontWeight="700" x={center} y="220">
              {shore.es}
            </text>
            <text fill={COLOR.muted} fontSize="14" x={center} y="246">
              {shore.en}
            </text>
          </g>
        );
      })}

      {/* Quadratic control point sits at twice the rise, so the arch peaks at y=58. */}
      <path d="M230 140 Q580 -24 930 140" fill="none" stroke={COLOR.firm} strokeWidth="2.5" />
      {WIDE_HANGERS.map((x) => (
        <line
          key={x}
          stroke={COLOR.firm}
          strokeOpacity="0.45"
          strokeWidth="1.2"
          x1={x}
          x2={x}
          y1={archY(x, 580, 350, 140, 82)}
          y2="136"
        />
      ))}
      <rect fill={COLOR.firm} height="88" width="12" x="574" y="52" />

      <path d="M520 148 L640 148 L668 300 L492 300 Z" fill={COLOR.pillar} stroke={COLOR.firm} strokeWidth="2" />
      <g textAnchor="middle">
        <text fill={COLOR.firm} fontSize="12" fontWeight="600" letterSpacing="2" x="580" y="186">
          THE FIRM
        </text>
        <text fill={COLOR.white} fontFamily={DISPLAY} fontSize="40" fontWeight="700" x="580" y="236">
          EFI
        </text>
        <text fill={COLOR.muted} fontSize="13" x="580" y="270">
          sostiene el cruce
        </text>
      </g>

      <rect fill={COLOR.energy} height="12" width="233" x="230" y="136" />
      <rect fill={COLOR.white} height="12" width="234" x="463" y="136" />
      <rect fill={COLOR.capital} height="12" width="233" x="697" y="136" />
      <path d="M463 136 V148 M697 136 V148" stroke={COLOR.navy} strokeWidth="3" />

      <g fontSize="14" fontWeight="600">
        <text fill={COLOR.energyText} textAnchor="middle" x="346" y="174">
          D1 Descubrir · Discover
        </text>
        <text fill={COLOR.white} textAnchor="end" x="562" y="124">
          D2 Evaluar
        </text>
        <text fill={COLOR.white} x="598" y="124">
          Evaluate
        </text>
        <text fill={COLOR.capital} textAnchor="middle" x="813" y="174">
          D3 Estructurar · Structure
        </text>
      </g>
    </svg>
  );
}

function CompactBridge() {
  return (
    <div className="mt-4 lg:hidden">
      <svg aria-label={DESCRIPTION} className="h-auto w-full" role="img" viewBox="0 0 360 196">
        <rect fill={COLOR.shore} height="24" width="188" x="86" y="170" />
        {shores.map((shore, index) => (
          <g key={shore.label}>
            <rect
              fill={COLOR.shore}
              height="108"
              stroke={index === 0 ? COLOR.energy : COLOR.capital}
              strokeOpacity="0.7"
              strokeWidth="1.5"
              width="85"
              x={index === 0 ? 1 : 274}
              y="86"
            />
            <text
              fill={shore.color}
              fontSize="13"
              fontWeight="600"
              letterSpacing="1"
              textAnchor="middle"
              x={index === 0 ? 43.5 : 316.5}
              y="145"
            >
              {index === 0 ? "ENERGÍA" : "CAPITAL"}
            </text>
          </g>
        ))}
        <path d="M86 86 Q180 -46 274 86" fill="none" stroke={COLOR.firm} strokeWidth="2.5" />
        {COMPACT_HANGERS.map((x) => (
          <line
            key={x}
            stroke={COLOR.firm}
            strokeOpacity="0.45"
            strokeWidth="1.2"
            x1={x}
            x2={x}
            y1={archY(x, 180, 94, 86, 66)}
            y2="82"
          />
        ))}
        <rect fill={COLOR.firm} height="72" width="8" x="176" y="14" />
        <path d="M130 94 L230 94 L242 188 L118 188 Z" fill={COLOR.pillar} stroke={COLOR.firm} strokeWidth="2" />
        <g textAnchor="middle">
          <text fill={COLOR.firm} fontSize="12" fontWeight="600" letterSpacing="1.5" x="180" y="115">
            THE FIRM
          </text>
          <text fill={COLOR.white} fontFamily={DISPLAY} fontSize="32" fontWeight="700" x="180" y="150">
            EFI
          </text>
          <text fill={COLOR.muted} fontSize="12" x="180" y="174">
            sostiene el cruce
          </text>
        </g>
        <rect fill={COLOR.energy} height="10" width="63" x="86" y="82" />
        <rect fill={COLOR.white} height="10" width="62" x="149" y="82" />
        <rect fill={COLOR.capital} height="10" width="63" x="211" y="82" />
        <path d="M149 82 V92 M211 82 V92" stroke={COLOR.navy} strokeWidth="2.5" />
      </svg>

      <div className="mt-5 grid grid-cols-2 gap-4">
        {shores.map((shore, index) => (
          <div className={index === 0 ? "" : "text-right"} key={shore.label}>
            <p className="text-base font-bold leading-6 text-white [font-family:var(--font-gateway-display)]">
              {shore.es}
            </p>
            <p className="mt-1 text-sm leading-5 text-[#8EA5C3]" lang="en">
              {shore.en}
            </p>
          </div>
        ))}
      </div>

      <ol className="mt-6 grid gap-2.5 border-t border-[#14294A] pt-5">
        {spans.map((span) => (
          <li className="flex items-center gap-3 text-[0.9375rem] font-semibold text-white" key={span.code}>
            <span aria-hidden="true" className="h-2 w-7 shrink-0" style={{ backgroundColor: span.color }} />
            <span>
              {span.code} {span.es} ·{" "}
              <span lang="en">{span.en}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
