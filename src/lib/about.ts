import { homeEn, homeEs, type HomeCopy } from "@/lib/home";

type Contrast = { label: string; from: string; to: string; text: string };

export type AboutCopy = {
  hero: { title: string; text: string; figure: string; figureText: string };
  line: {
    eyebrow: string;
    title: string;
    text: string;
    description: string;
    engineering: string;
    /** Six stages, from portfolio diagnosis to the capital market. */
    stages: readonly [string, string, string, string, string, string];
    leap: string;
  };
  structuring: {
    eyebrow: string;
    title: string;
    text: string;
    separate: Contrast;
    trinomio: Contrast;
  };
  founder: {
    eyebrow: string;
    name: string;
    role: string;
    facts: readonly { strong: string; rest: string }[];
  };
  work: { eyebrow: string; title: string; text: string };
  capabilities: { eyebrow: string; title: string; items: HomeCopy["about"]["capabilities"] };
  philosophy: {
    eyebrow: string;
    title: string;
    principles: readonly { title: string; text: string }[];
    quote: string;
  };
  closing: { motto: string; cta: string; href: string };
};

export const aboutEs: AboutCopy = {
  hero: {
    title: "Del portafolio de energía al mercado de capitales, en una sola línea.",
    text: "Nacimos en el mercado de capitales. Por eso sabemos llevar una inversión de energía hasta donde el capital la puede financiar.",
    figure: "US$350+",
    figureText:
      "millones estructurados por nuestro fundador en el mercado costarricense, en colones y en dólares, públicos y privados.",
  },
  line: {
    eyebrow: "Lo que nos distingue",
    title: "Las ingenierías llegan hasta la construcción. Nosotros seguimos hasta el capital.",
    text: "Diseñar plantas, construirlas y medir sus riesgos de obra es un trabajo que hacen muy bien las firmas de ingeniería. Lo que casi nadie hace es la línea completa: optimizar el portafolio, traducir esa cifra a flujo de caja y estructurar la inversión para que el mercado de capitales la pueda comprar.",
    description:
      "Seis etapas: diagnóstico del portafolio, diseño de plantas, construcción, evaluación financiera, estructuración y mercado de capitales. Las ingenierías cubren el diseño y la construcción; Trinomio recorre toda la línea, desde el diagnóstico con EFI hasta el salto al capital.",
    engineering: "Ingenierías y EPC",
    stages: [
      "Diagnóstico del portafolio",
      "Diseño de plantas",
      "Construcción (EPC)",
      "Evaluación financiera",
      "Estructuración",
      "Mercado de capitales",
    ],
    leap: "el salto hasta el capital",
  },
  structuring: {
    eyebrow: "La estructuración, dentro de casa",
    title:
      "No necesita buscar un estructurador aparte. La estructuración la hace nuestra empresa especializada, Aureon Nexus.",
    text: "Un estructurador financiero ve el riesgo cuando ya llegó al mercado: tasas, plazos, garantías. No ve cómo ese riesgo se formó antes, en la forma en que el embalse, las plantas, las baterías y los contratos dependen unos de otros. Nosotros estructuramos desde ahí, porque medimos esas relaciones antes de traducirlas a flujo de caja. El riesgo que el capital mide nace en el portafolio de energía.",
    separate: {
      label: "Estructurador por separado",
      from: "Portafolio de energía",
      to: "Riesgo financiero",
      text: "Recibe un proyecto ya definido y lo evalúa solo: no sabe qué le pasa al riesgo cuando cambia el agua o un contrato.",
    },
    trinomio: {
      label: "Trinomio",
      from: "Portafolio de energía",
      to: "Riesgo financiero",
      text: "Sabe de dónde viene cada riesgo y cuánto cambia con cada escenario. Por eso puede estructurar para el año malo, no para el promedio.",
    },
  },
  founder: {
    eyebrow: "Quién está detrás",
    name: "Oscar Luis Chaves Bolaños",
    role: "Fundador de Trinomio",
    facts: [
      {
        strong: "Treinta y seis años en el mercado de capitales",
        rest: ", de corredor de bolsa a presidente de un puesto de bolsa regulado.",
      },
      {
        strong: "Exmiembro de la Junta Directiva de la Bolsa Nacional de Valores",
        rest: " de Costa Rica.",
      },
      {
        strong: "Más de US$350 millones estructurados",
        rest: " entre 2007 y 2016, en emisiones públicas y financiamientos privados.",
      },
      {
        strong: "Desde 2018, dedicado a la transición energética",
        rest: ": el puente entre la energía y el capital.",
      },
    ],
  },
  work: {
    eyebrow: "Trabajo en curso",
    title: "SANSES: contrato firmado con Coopesantos",
    text: "Contrato de compra de energía firmado, en proceso hacia su fecha de operación comercial. SANSES muestra cómo una oportunidad solar se convierte en una estructura gobernada: contratos, vehículo de proyecto, gobierno y relación con una distribuidora. Solar es el primer caso, no el límite del modelo.",
  },
  capabilities: {
    eyebrow: "Tres capacidades",
    title: "Lo que nos permite hacerlo, una y otra vez.",
    items: homeEs.about.capabilities,
  },
  philosophy: {
    eyebrow: "Nuestra filosofía",
    title: "La convicción de transformar la incertidumbre en oportunidades",
    principles: [
      {
        title: "Visión",
        text: "Reconocer nuevas posibilidades incluso cuando los resultados todavía no son evidentes.",
      },
      {
        title: "Convicción",
        text: "Sostener un propósito fundamentado frente a la incertidumbre.",
      },
      {
        title: "Perseverancia",
        text: "Transformar esa visión en realidad mediante conocimiento, disciplina y acción.",
      },
    ],
    quote:
      "«La incertidumbre pone a prueba nuestras convicciones; la perseverancia transforma nuestra visión en realidad».",
  },
  closing: { motto: "Antes de invertir, comprender.", cta: "Conversemos", href: "/es/contacto" },
};

export const aboutEn: AboutCopy = {
  hero: {
    title: "From the energy portfolio to the capital market, in a single line.",
    text: "We were born in the capital markets. That is why we know how to take an energy investment to the point where capital can finance it.",
    figure: "US$350+",
    figureText:
      "million structured by our founder in the Costa Rican market, in colones and in dollars, public and private.",
  },
  line: {
    eyebrow: "What sets us apart",
    title: "Engineering firms go as far as construction. We continue all the way to capital.",
    text: "Designing plants, building them and measuring their construction risks is work that engineering firms do very well. What almost no one does is the whole line: optimize the portfolio, translate that figure into cash flow, and structure the investment so that the capital market can buy it.",
    description:
      "Six stages: portfolio diagnosis, plant design, construction, financial evaluation, structuring and capital market. Engineering firms cover design and construction; Trinomio follows the whole line, from the diagnosis with EFI to the leap to capital.",
    engineering: "Engineering and EPC",
    stages: [
      "Portfolio diagnosis",
      "Plant design",
      "Construction (EPC)",
      "Financial evaluation",
      "Structuring",
      "Capital market",
    ],
    leap: "the leap to capital",
  },
  structuring: {
    eyebrow: "Structuring, in-house",
    title:
      "You don't need to look for a separate structurer. Our specialized company, Aureon Nexus, does the structuring.",
    text: "A financial structurer sees risk once it has reached the market: rates, terms, guarantees. It does not see how that risk was formed earlier, in the way the reservoir, the plants, the batteries and the contracts depend on one another. We structure from there, because we measure those relationships before translating them into cash flow. The risk that capital measures is born in the energy portfolio.",
    separate: {
      label: "Separate structurer",
      from: "Energy portfolio",
      to: "Financial risk",
      text: "Receives a project that is already defined and evaluates it alone: it does not know what happens to the risk when the water or a contract changes.",
    },
    trinomio: {
      label: "Trinomio",
      from: "Energy portfolio",
      to: "Financial risk",
      text: "Knows where each risk comes from and how much it changes in each scenario. That is why it can structure for the bad year, not for the average.",
    },
  },
  founder: {
    eyebrow: "Who is behind it",
    name: "Oscar Luis Chaves Bolaños",
    role: "Founder of Trinomio",
    facts: [
      {
        strong: "Thirty-six years in the capital market",
        rest: ", from stockbroker to president of a regulated brokerage firm.",
      },
      {
        strong: "Former member of the Board of Directors of the Bolsa Nacional de Valores",
        rest: ", Costa Rica's national stock exchange.",
      },
      {
        strong: "More than US$350 million structured",
        rest: " between 2007 and 2016, in public issues and private financings.",
      },
      {
        strong: "Dedicated to the energy transition since 2018",
        rest: ": the bridge between energy and capital.",
      },
    ],
  },
  work: {
    eyebrow: "Work under way",
    title: "SANSES: contract signed with Coopesantos",
    text: "Power purchase agreement signed, on its way to commercial operation. SANSES shows how a solar opportunity becomes a governed structure: contracts, project vehicle, governance and a relationship with a distribution utility. Solar is the first case, not the limit of the model.",
  },
  capabilities: {
    eyebrow: "Three capabilities",
    title: "What lets us do it, time and again.",
    items: homeEn.about.capabilities,
  },
  philosophy: {
    eyebrow: "Our philosophy",
    title: "The conviction to turn uncertainty into opportunity",
    principles: [
      {
        title: "Vision",
        text: "Recognizing new possibilities even when the results are not yet evident.",
      },
      {
        title: "Conviction",
        text: "Holding a well-founded purpose in the face of uncertainty.",
      },
      {
        title: "Perseverance",
        text: "Turning that vision into reality through knowledge, discipline and action.",
      },
    ],
    quote:
      "“Uncertainty tests our convictions; perseverance turns our vision into reality.”",
  },
  closing: { motto: "Understand before you invest.", cta: "Let's talk", href: "/en/contact" },
};
