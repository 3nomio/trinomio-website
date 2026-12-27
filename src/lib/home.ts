import type { BridgeLabels } from "@/components/BridgeDiagram";

type Card = { title: string; text: string };

export type HomeCopy = {
  hero: {
    title: string;
    text: string;
    primary: string;
    secondary: string;
  };
  chart: {
    title: string;
    tag: string;
    description: string;
    peak: string;
    hydro: string;
    solar: string;
    purchases: string;
  };
  shift: {
    eyebrow: string;
    title: string;
    before: { label: string; question: string };
    after: { label: string; question: string };
  };
  answers: { eyebrow: string; title: string; items: readonly Card[]; note: string };
  board: {
    eyebrow: string;
    title: string;
    question: string;
    points: readonly string[];
    closing: string;
  };
  bridge: {
    eyebrow: string;
    title: string;
    caption: string;
    labels: BridgeLabels;
    roles: readonly { who: string; does: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    text: string;
    figure: string;
    figureText: string;
    capabilitiesTitle: string;
    capabilities: readonly (Card & { alias?: string })[];
    motto: string;
    cta: string;
  };
  insights: {
    eyebrow: string;
    title: string;
    all: string;
    featured: readonly { slug: string; tag: string }[];
  };
  closing: { title: string; text: string; cta: string };
  links: { contact: string; efi: string; about: string; insights: string };
};

export const homeEs: HomeCopy = {
  hero: {
    title: "Le decimos cuánto vale cada recurso de su sistema, y cuánto le cuesta un año malo.",
    text: "Antes de comprar tecnología, conozca su portafolio. Con sus propios datos medimos cuánto le cuesta operar como opera hoy, qué límite le cuesta más y qué inversión o qué contrato lo bajaría.",
    primary: "Conversemos sobre su portafolio",
    secondary: "Cómo lo hacemos",
  },
  chart: {
    title: "Un día de su portafolio, hora por hora",
    tag: "Ilustrativo · sin datos de clientes",
    description:
      "Ejemplo ilustrativo: hidro propia, solar y compras al ICE a lo largo de un día. Las compras son mayores en la punta de la noche, la hora más cara.",
    peak: "punta: la hora más cara",
    hydro: "Hidro propia",
    solar: "Solar",
    purchases: "Compras al ICE",
  },
  shift: {
    eyebrow: "La pregunta cambió",
    title:
      "La distribuidora del futuro administra un portafolio en el tiempo, no una colección de plantas y contratos.",
    before: {
      label: "Gestión tradicional",
      question:
        "¿Cuánta energía debemos comprarle al ICE, y qué planta nueva podría reducir esas compras?",
    },
    after: {
      label: "Gestión con EFI",
      question:
        "¿Cómo debe operar todo nuestro portafolio, a lo largo del tiempo, para costar lo menos posible cuando el agua, los precios y las reglas cambian?",
    },
  },
  answers: {
    eyebrow: "Cuatro respuestas que hoy no tiene",
    title: "Cada respuesta es una cifra, medida con los datos de su propia empresa.",
    items: [
      {
        title: "¿Cuánto vale nuestra agua en cada temporada?",
        text: "Cuándo conviene turbinar y cuándo guardar, semana por semana.",
      },
      {
        title: "¿Cuánto nos cuestan los contratos rígidos?",
        text: "El costo de cada mínimo de compra, y lo que vale renegociarlo.",
      },
      {
        title: "¿Cuánto aporta una batería a todo el sistema?",
        text: "No solo a su planta solar: también al embalse y a las compras.",
      },
      {
        title: "¿Cuánto nos cuesta un año seco?",
        text: "Y cuánto lo reduce cada inversión.",
      },
    ],
    note: "Esto es lo que medimos. El método está en validación con una primera distribuidora.",
  },
  board: {
    eyebrow: "Para la junta directiva",
    title: "Antes de aprobar una inversión, haga una sola pregunta.",
    question: "«¿Qué dice la optimización de nuestro portafolio sobre esta inversión?»",
    points: [
      "Su efecto sobre el costo total del portafolio, no solo sobre las compras al ICE.",
      "Cómo se comporta en un año seco y en uno lluvioso.",
      "El estudio del proveedor como un insumo, no como la estrategia de la empresa.",
    ],
    closing: "La inversión en tecnología sigue al diagnóstico del portafolio; no lo precede.",
  },
  bridge: {
    eyebrow: "Del diagnóstico al capital",
    title: "Las mismas cifras que bajan su costo son las que el capital necesita para financiar.",
    caption: "Un mismo número, dos orillas",
    labels: {
      description:
        "Un puente entre la orilla de la energía y la del capital: tres tramos, descubrir, evaluar y estructurar, sostenidos por un pilar central, la firma, con EFI.",
      shores: [
        {
          label: "Energía",
          shortLabel: "Energía",
          title: "El menor costo posible",
          note: "de su sistema",
        },
        {
          label: "Capital",
          shortLabel: "Capital",
          title: "Un riesgo que se mide",
          note: "para financiar",
        },
      ],
      firm: "LA FIRMA",
      firmNote: "sostiene el cruce",
      d1: "D1 Descubrir",
      d2: ["D2", "Evaluar"],
      d3: "D3 Estructurar",
      spans: ["D1 Descubrir", "D2 Evaluar", "D3 Estructurar"],
    },
    roles: [
      { who: "Trinomio", does: "diagnostica" },
      { who: "Aureon Nexus", does: "estructura" },
      { who: "La entidad regulada", does: "coloca" },
    ],
  },
  about: {
    eyebrow: "Quiénes somos",
    title:
      "Nacimos en el mercado de capitales. Ahora llevamos su método a los portafolios de energía.",
    text: "Durante décadas, nuestro fundador estructuró financiamientos con una idea central de las finanzas: el mejor portafolio no es la suma de los mejores activos, sino la combinación que da más valor para el riesgo que se acepta. Hoy aplicamos esa misma idea a plantas, embalses, baterías y contratos. Así el puente entre la energía y el capital deja de ser una metáfora.",
    figure: "US$350+",
    figureText:
      "millones estructurados por nuestro fundador en el mercado de capitales costarricense, en colones y en dólares.",
    capabilitiesTitle: "Tres capacidades que nos permiten hacerlo",
    capabilities: [
      {
        title: "Sentir",
        alias: "Sensing",
        text: "Leer hacia dónde se mueve el valor antes de que el mercado lo reconozca: las fuerzas regulatoria, tecnológica, geopolítica y climática.",
      },
      {
        title: "Capturar",
        alias: "Seizing",
        text: "Convertir esa lectura en cifras y en estructuras: medir cuánto vale cada recurso y diseñar cómo llega el capital.",
      },
      {
        title: "Transformar",
        alias: "Transforming",
        text: "Reconfigurar el portafolio cuando cambian las reglas, la tecnología o el clima, sin esperar a que el cambio se imponga.",
      },
    ],
    motto: "Antes de invertir, comprender.",
    cta: "Conozca quiénes somos",
  },
  insights: {
    eyebrow: "Insights",
    title: "Lo que estamos pensando",
    all: "Ver todos los artículos",
    featured: [
      { slug: "elegible-no-es-financiable", tag: "Capital" },
      { slug: "por-que-el-pais-mas-renovable-paga-mas", tag: "Juntas y gerencias" },
      { slug: "el-futuro-no-cabe-en-la-estructura-anterior", tag: "Fundamentos" },
    ],
  },
  closing: {
    title: "Empecemos por sus últimos cinco años de operación.",
    text: "Con esos datos le mostramos cuánto paga de más hoy y qué límite le cuesta más.",
    cta: "Conversemos sobre su portafolio",
  },
  links: {
    contact: "/es/contacto",
    efi: "/es/efi",
    about: "/es/quienes-somos",
    insights: "/es/insights",
  },
};

export const homeEn: HomeCopy = {
  hero: {
    title: "We tell you what every resource in your system is worth, and what a bad year costs you.",
    text: "Before you buy technology, know your portfolio. Using your own data, we measure what it costs to operate the way you do today, which constraint costs you most, and which investment or contract would lower it.",
    primary: "Let's talk about your portfolio",
    secondary: "How we do it",
  },
  chart: {
    title: "A day in your portfolio, hour by hour",
    tag: "Illustrative · no client data",
    description:
      "Illustrative example: own hydro, solar and grid purchases over one day. Purchases are highest at the evening peak, the most expensive hour.",
    peak: "peak: the costliest hour",
    hydro: "Own hydro",
    solar: "Solar",
    purchases: "Grid purchases",
  },
  shift: {
    eyebrow: "The question has changed",
    title:
      "The utility of the future manages a portfolio over time, not a collection of plants and contracts.",
    before: {
      label: "Traditional management",
      question:
        "How much energy should we buy from the national grid, and which new plant could reduce those purchases?",
    },
    after: {
      label: "Management with EFI",
      question:
        "How should our whole portfolio operate over time to cost as little as possible when water, prices and rules change?",
    },
  },
  answers: {
    eyebrow: "Four answers you don't have today",
    title: "Each answer is a figure, measured with your own company's data.",
    items: [
      {
        title: "What is our water worth in each season?",
        text: "When to generate and when to store, week by week.",
      },
      {
        title: "What do rigid contracts cost us?",
        text: "The cost of every minimum purchase, and what renegotiating it is worth.",
      },
      {
        title: "What does a battery add to the whole system?",
        text: "Not only to your solar plant: to the reservoir and to purchases as well.",
      },
      {
        title: "What does a dry year cost us?",
        text: "And how much each investment reduces it.",
      },
    ],
    note: "This is what we measure. The method is being validated with a first distribution utility.",
  },
  board: {
    eyebrow: "For the board of directors",
    title: "Before approving an investment, ask one question.",
    question: "“What does the optimization of our portfolio say about this investment?”",
    points: [
      "Its effect on the total cost of the portfolio, not only on grid purchases.",
      "How it performs in a dry year and in a wet one.",
      "The supplier's study as an input, not as the company's strategy.",
    ],
    closing: "Investment in technology follows the portfolio diagnosis; it does not come before it.",
  },
  bridge: {
    eyebrow: "From diagnosis to capital",
    title: "The same figures that lower your cost are the ones capital needs in order to finance.",
    caption: "One number, two shores",
    labels: {
      description:
        "A bridge between the energy shore and the capital shore, in three spans: discover, evaluate and structure, held up by a central pillar, the firm, with EFI.",
      shores: [
        {
          label: "Energy",
          shortLabel: "Energy",
          title: "The lowest cost",
          note: "your system can reach",
        },
        {
          label: "Capital",
          shortLabel: "Capital",
          title: "A measured risk",
          note: "that can be financed",
        },
      ],
      firm: "THE FIRM",
      firmNote: "holds up the bridge",
      d1: "D1 Discover",
      d2: ["D2", "Evaluate"],
      d3: "D3 Structure",
      spans: ["D1 Discover", "D2 Evaluate", "D3 Structure"],
    },
    roles: [
      { who: "Trinomio", does: "diagnoses" },
      { who: "Aureon Nexus", does: "structures" },
      { who: "The regulated entity", does: "places the securities" },
    ],
  },
  about: {
    eyebrow: "Who we are",
    title: "We were born in the capital markets. Now we bring their method to energy portfolios.",
    text: "For decades, our founder structured financing around one central idea in finance: the best portfolio is not the sum of the best assets, but the combination that gives the most value for the risk accepted. Today we apply that same idea to plants, reservoirs, batteries and contracts. That is how the bridge between energy and capital stops being a metaphor.",
    figure: "US$350+",
    figureText:
      "million structured by our founder in the Costa Rican capital market, in colones and in dollars.",
    capabilitiesTitle: "Three capabilities that let us do it",
    capabilities: [
      {
        title: "Sensing",
        text: "Reading where value is moving before the market recognizes it: the regulatory, technological, geopolitical and climate forces.",
      },
      {
        title: "Seizing",
        text: "Turning that reading into figures and structures: measuring what each resource is worth and designing how capital arrives.",
      },
      {
        title: "Transforming",
        text: "Reconfiguring the portfolio when rules, technology or the climate shift, without waiting for change to be imposed.",
      },
    ],
    motto: "Understand before you invest.",
    cta: "Learn who we are",
  },
  insights: {
    eyebrow: "Insights",
    title: "What we are thinking about",
    all: "See all articles",
    featured: [
      { slug: "eligible-is-not-bankable", tag: "Capital" },
      { slug: "costa-rica-energy-reform-investment-signal", tag: "Regulation" },
      { slug: "resilience-forged-when-structures-fail", tag: "Foundations" },
    ],
  },
  closing: {
    title: "Let's start with your last five years of operation.",
    text: "With that data we show you how much you overpay today and which constraint costs you most.",
    cta: "Let's talk about your portfolio",
  },
  links: {
    contact: "/en/contact",
    efi: "/en/efi",
    about: "/en/about",
    insights: "/en/insights",
  },
};
