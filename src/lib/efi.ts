type Step = { code: string; name: string; text: string };

export type EfiCopy = {
  hero: { eyebrow: string; title: string; text: string; navLabel: string; nav: readonly string[] };
  assets: {
    eyebrow: string;
    title: string;
    supplier: { label: string; from: string; to: string; text: string };
    efi: { label: string; resources: readonly string[]; text: string };
  };
  time: {
    eyebrow: string;
    title: string;
    photo: {
      label: string;
      title: string;
      hour: string;
      layers: readonly [purchases: string, solar: string, hydro: string];
      description: string;
      text: string;
    };
    film: {
      label: string;
      title: string;
      drySeason: string;
      level: string;
      months: readonly [start: string, end: string];
      description: string;
      text: string;
    };
    contract: { title: string; text: string };
  };
  scenarios: {
    eyebrow: string;
    title: string;
    text: string;
    items: readonly string[];
    note: string;
    insurer: { label: string; text: string; results: readonly string[]; closing: string };
  };
  flexibility: { eyebrow: string; title: string; text: string; steps: readonly string[] };
  board: {
    eyebrow: string;
    title: string;
    questions: readonly { question: string; answer: string }[];
  };
  after: {
    eyebrow: string;
    title: string;
    steps: readonly [Step, Step, Step];
    disclaimer: string;
    article: { text: string; label: string; href: string };
    cycleLabel: string;
    cycle: readonly string[];
    closing: string;
    cta: string;
    href: string;
  };
};

export const efiEs: EfiCopy = {
  hero: {
    eyebrow: "EFI · Energy Finance Integration",
    title:
      "EFI no receta una batería. Descubre si, cuándo, dónde y cómo una flexibilidad adicional baja el costo de todo su portafolio.",
    text: "Un método de trabajo, no un software. Responde las cinco preguntas que una junta directiva necesita contestar antes de invertir.",
    navLabel: "Las cinco preguntas",
    nav: [
      "Activo por activo",
      "La foto y la película",
      "Escenarios",
      "Flexibilidad que vale",
      "Qué traer a la junta",
    ],
  },
  assets: {
    eyebrow: "Pregunta 1",
    title: "El valor de un recurso no le pertenece: depende de con qué opera.",
    supplier: {
      label: "El estudio de un proveedor",
      from: "Planta o batería",
      to: "Tarifa fija",
      text: "Evalúa el proyecto solo. No ve el embalse, las otras plantas ni los contratos.",
    },
    efi: {
      label: "EFI: el portafolio completo",
      resources: ["Embalse", "Hidro", "Solar", "Batería", "Contratos", "Red"],
      text: "Una batería que descarga en la noche puede valer más por el agua que deja guardada para la época seca que por la energía que entrega.",
    },
  },
  time: {
    eyebrow: "Pregunta 2",
    title: "Lo más barato en una hora puede ser lo más caro en la temporada.",
    photo: {
      label: "La foto",
      title: "Cada hora se resuelve sola",
      hour: "15:00 h",
      layers: ["compras", "solar", "hidro"],
      description: "Ilustrativo: una sola hora, cubierta con compras, solar e hidro.",
      text: "Qué combinación cubre la demanda al menor costo, qué vale la energía en esa hora y qué límite estorba.",
    },
    film: {
      label: "La película",
      title: "Lo que se decide hoy cambia mañana",
      drySeason: "temporada seca",
      level: "nivel del embalse",
      months: ["jul", "jun"],
      description:
        "Ilustrativo: el nivel del embalse de julio a junio. Baja durante la temporada seca, de diciembre a abril, y se recupera con las lluvias.",
      text: "El agua del embalse, la energía de una batería y un contrato con mínimos de compra tienen valor a lo largo del tiempo.",
    },
    contract: {
      title: "Un contrato rígido también tiene un costo, y ese costo se puede medir.",
      text: "Cuando un contrato obliga a comprar más de lo que el sistema necesita, encarece la operación de todo el portafolio. Medir ese costo convierte una renegociación en aritmética.",
    },
  },
  scenarios: {
    eyebrow: "Pregunta 3",
    title:
      "No prometemos que el riesgo sea fijo: mostramos cómo se mueve y lo medimos mientras se mueve.",
    text: "El mismo sistema se resuelve en escenarios coherentes. Compararlos muestra qué límites aprietan en casi todos y qué inversiones resisten.",
    items: [
      "El Niño y La Niña",
      "Caudales del embalse",
      "Precios de compra",
      "Crecimiento de la demanda",
      "Cambio tecnológico",
      "Reforma eléctrica en discusión",
    ],
    note: "Los escenarios dan la evidencia operativa. Medir probabilidades y riesgo financiero es un paso posterior.",
    insurer: {
      label: "Como una aseguradora",
      text: "No sabe qué carro va a chocar, pero sabe cuántos choques habrá en un año. Corremos su sistema muchas veces y entregamos tres resultados:",
      results: ["Esperado", "Un año malo", "Peor caso razonable"],
      closing: "Estructuramos para el año malo, no para el promedio.",
    },
  },
  flexibility: {
    eyebrow: "Pregunta 4 · Caso ilustrativo",
    title:
      "Una temporada seca, recorrida en orden: la inversión aparece al final, si aparece.",
    text: "Una cooperativa con embalse enfrenta menos lluvia, más demanda en ciertas horas y compras más caras. La reacción habitual es comprar más o pedir cotizaciones de baterías. EFI recorre primero todo el portafolio:",
    steps: [
      "Cuánta agua asignar a cada semana",
      "Cómo operar las demás plantas",
      "Cuándo se justifica comprar al ICE",
      "Si una flexibilidad adicional baja el costo total",
    ],
  },
  board: {
    eyebrow: "Pregunta 5",
    title: "Ocho preguntas que la gerencia debería traer respondidas a la junta.",
    questions: [
      {
        question: "¿Cuánto estamos pagando de más hoy, operando lo que ya tenemos?",
        answer: "EFI compara lo que cuesta operar su sistema hoy con lo que costaría operarlo de la mejor forma posible, con las mismas plantas y los mismos contratos. Esa diferencia es valor que se puede capturar sin invertir.",
      },
      {
        question: "¿Cuál es el límite que más nos cuesta?",
        answer: "Una línea saturada, una planta al tope, un contrato rígido, el embalse en época seca. EFI mide cuánto bajaría su costo si cada límite se aflojara, y así señala dónde conviene invertir primero.",
      },
      {
        question: "¿Cuáles de nuestras plantas se pagan solas y cuáles consumen caja?",
        answer: "Cada planta recibe dos libros: el efectivo que genera y la deuda que carga. Al netearlos aparecen las que aportan y las que drenan.",
      },
      {
        question: "¿Cuánto podemos crecer sin contraer deuda nueva?",
        answer: "EFI proyecta diez años del efectivo que queda para invertir después del financiamiento.",
      },
      {
        question: "¿Qué le hacen la solar, las baterías y los vehículos eléctricos a lo que ya tenemos?",
        answer: "Cambian tanto lo que cuesta una planta nueva como lo que ganan sus plantas existentes, hora por hora. Por eso cada inversión se evalúa contra su sistema completo, nunca por separado.",
      },
      {
        question: "¿Qué pasa en un año seco?",
        answer: "Cuando su generación hidroeléctrica produce menos, la tarifa de generación que usted paga tiende a subir. EFI evalúa ambas cosas juntas.",
      },
      {
        question: "¿Qué puede ganar el almacenamiento ahora que los servicios a la red se están tarifando?",
        answer: "EFI valora la reserva y la flexibilidad bajo las nuevas reglas, con las tarifas todavía en revisión.",
      },
      {
        question: "¿Cómo cambian nuestra posición los proyectos de ley en discusión?",
        answer: "EFI corre su empresa bajo la ley vigente y bajo cada proyecto que está en la Asamblea Legislativa.",
      },
    ],
  },
  after: {
    eyebrow: "Después del diagnóstico",
    title: "Primero se descubre el valor; después se evalúa y se estructura.",
    steps: [
      {
        code: "D1",
        name: "Descubrimiento",
        text: "El costo mínimo del portafolio y el valor de cada límite, en el tiempo y por escenario.",
      },
      {
        code: "D2",
        name: "Evaluación",
        text: "Los beneficios y exposiciones descubiertos, traducidos a flujo de caja y valor financiero.",
      },
      {
        code: "D3",
        name: "Estructuración",
        text: "Los contratos y la forma en que llega el capital, según el riesgo que acepta.",
      },
    ],
    disclaimer:
      "EFI no garantiza la aprobación de un financiamiento, una reducción del costo de capital ni el acceso al capital: prepara los activos para que los financiadores puedan evaluarlos.",
    article: {
      text: "¿Por qué un buen proyecto no siempre llega al capital?",
      label: "Lea «Elegible no es financiable»",
      href: "/es/insights/elegible-no-es-financiable",
    },
    cycleLabel: "Cómo trabajamos con cada distribuidora",
    cycle: [
      "Mapa de escenarios",
      "Diagnóstico del costo actual",
      "Mapa de fronteras",
      "Plan de inversiones",
      "Estructuración",
    ],
    closing: "La inversión sigue al diagnóstico; no lo precede.",
    cta: "Conversemos sobre su portafolio",
    href: "/es/contacto",
  },
};

export const efiEn: EfiCopy = {
  hero: {
    eyebrow: "EFI · Energy Finance Integration",
    title:
      "EFI does not prescribe a battery. It discovers whether, when, where and how added flexibility lowers the cost of your whole portfolio.",
    text: "A way of working, not a piece of software. It answers the five questions a board of directors needs to settle before investing.",
    navLabel: "The five questions",
    nav: [
      "Asset by asset",
      "The photo and the film",
      "Scenarios",
      "Flexibility that pays",
      "What to bring to the board",
    ],
  },
  assets: {
    eyebrow: "Question 1",
    title: "A resource's value is not its own: it depends on what it operates with.",
    supplier: {
      label: "A supplier's study",
      from: "Plant or battery",
      to: "Fixed tariff",
      text: "Evaluates the project alone. It does not see the reservoir, the other plants or the contracts.",
    },
    efi: {
      label: "EFI: the whole portfolio",
      resources: ["Reservoir", "Hydro", "Solar", "Battery", "Contracts", "Grid"],
      text: "A battery that discharges at night can be worth more for the water it leaves stored for the dry season than for the energy it delivers.",
    },
  },
  time: {
    eyebrow: "Question 2",
    title: "What is cheapest in one hour can be the most expensive over the season.",
    photo: {
      label: "The photo",
      title: "Each hour is solved on its own",
      hour: "3:00 pm",
      layers: ["purchases", "solar", "hydro"],
      description: "Illustrative: a single hour, covered by purchases, solar and hydro.",
      text: "Which combination covers demand at the lowest cost, what energy is worth in that hour, and which limit gets in the way.",
    },
    film: {
      label: "The film",
      title: "What is decided today changes tomorrow",
      drySeason: "dry season",
      level: "reservoir level",
      months: ["Jul", "Jun"],
      description:
        "Illustrative: the reservoir level from July to June. It falls during Costa Rica's dry season, December to April, and recovers with the rains.",
      text: "The water in the reservoir, the energy in a battery and a contract with minimum purchases all have value over time.",
    },
    contract: {
      title: "A rigid contract has a cost too, and that cost can be measured.",
      text: "When a contract requires buying more than the system needs, it raises the operating cost of the whole portfolio. Measuring that cost turns a renegotiation into arithmetic.",
    },
  },
  scenarios: {
    eyebrow: "Question 3",
    title:
      "We do not promise that risk stands still: we show how it moves and measure it while it moves.",
    text: "The same system is solved under coherent scenarios. Comparing them shows which limits bind in almost all of them and which investments hold up.",
    items: [
      "El Niño and La Niña",
      "Reservoir inflows",
      "Purchase prices",
      "Demand growth",
      "Technological change",
      "Electricity reform under discussion",
    ],
    note: "The scenarios provide the operating evidence. Measuring probabilities and financial risk is a later step.",
    insurer: {
      label: "Like an insurer",
      text: "It does not know which car will crash, but it knows how many crashes there will be in a year. We run your system many times and deliver three results:",
      results: ["Expected", "A bad year", "Reasonable worst case"],
      closing: "We structure for the bad year, not for the average.",
    },
  },
  flexibility: {
    eyebrow: "Question 4 · Illustrative case",
    title: "A dry season, taken in order: the investment comes last, if it comes at all.",
    text: "A cooperative with a reservoir faces less rain, more demand at certain hours and more expensive purchases. The usual reaction is to buy more or ask for battery quotes. EFI goes through the whole portfolio first:",
    steps: [
      "How much water to assign to each week",
      "How to operate the other plants",
      "When buying from the grid is justified",
      "Whether added flexibility lowers the total cost",
    ],
  },
  board: {
    eyebrow: "Question 5",
    title: "Eight questions management should bring to the board already answered.",
    questions: [
      {
        question: "How much are we overpaying today, running what we already own?",
        answer: "EFI compares what your system costs to run today with what it would cost to run it as well as possible, with the same plants and the same contracts. The difference is value you can capture without investing.",
      },
      {
        question: "Which limit costs us the most?",
        answer: "A congested line, a plant at its ceiling, a rigid contract, the reservoir in the dry season. EFI measures how much your cost would fall if each limit were eased, and so shows where to invest first.",
      },
      {
        question: "Which of our plants pay for themselves, and which consume cash?",
        answer: "Each plant gets two ledgers: the cash it earns and the debt it carries. Netting them shows contributors and drains.",
      },
      {
        question: "How much can we grow without taking on new debt?",
        answer: "EFI projects ten years of cash left for investment after financing.",
      },
      {
        question: "What do solar, batteries and electric vehicles do to what we already own?",
        answer: "They change both what a new plant costs and what your existing plants earn, hour by hour. That is why every investment is tested against your whole system, never on its own.",
      },
      {
        question: "What happens in a dry year?",
        answer: "When your hydro produces least, the generation tariff you pay tends to rise. EFI tests both together.",
      },
      {
        question: "What can storage earn now that grid services are being priced?",
        answer: "EFI values reserve and flexibility under the new rules, with tariffs still under review.",
      },
      {
        question: "How do the bills under discussion change our position?",
        answer: "EFI runs your company under today's law and under each bill before the Assembly.",
      },
    ],
  },
  after: {
    eyebrow: "After the diagnosis",
    title: "First the value is discovered; then it is evaluated and structured.",
    steps: [
      {
        code: "D1",
        name: "Discovery",
        text: "The portfolio's minimum cost and the value of each limit, over time and by scenario.",
      },
      {
        code: "D2",
        name: "Evaluation",
        text: "The benefits and exposures discovered, translated into cash flow and financial value.",
      },
      {
        code: "D3",
        name: "Structuring",
        text: "The contracts and the way capital arrives, according to the risk it accepts.",
      },
    ],
    disclaimer:
      "EFI does not guarantee a financing approval, a lower cost of capital or access to capital: it prepares assets so that financiers can evaluate them.",
    article: {
      text: "Why does a good project not always reach capital?",
      label: "Read “Eligible Is Not Bankable”",
      href: "/en/insights/eligible-is-not-bankable",
    },
    cycleLabel: "How we work with each utility",
    cycle: [
      "Scenario map",
      "Diagnosis of current cost",
      "Frontier map",
      "Investment plan",
      "Structuring",
    ],
    closing: "Investment follows the diagnosis; it does not come before it.",
    cta: "Let's talk about your portfolio",
    href: "/en/contact",
  },
};
