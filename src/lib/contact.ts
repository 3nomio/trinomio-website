export type ContactFormCopy = {
  name: string;
  organization: string;
  message: string;
  button: string;
  hint: string;
  subject: string;
};

export type ContactCopy = {
  hero: { eyebrow: string; title: string; text: string };
  paths: readonly { title: string; text: string; step: string }[];
  synthesis: {
    id: string;
    eyebrow: string;
    title: string;
    text: string;
    items: readonly { title: string; text: string }[];
  };
  write: { title: string; text: string; motto: string; form: ContactFormCopy };
};

export const contactEmail = "oscar@3nomio.com";

export const contactEs: ContactCopy = {
  hero: {
    eyebrow: "Contacto",
    title: "Cuéntenos desde dónde llega a la conversación.",
    text: "Tres caminos, una misma conversación: entender su portafolio antes de decidir.",
  },
  paths: [
    {
      title: "Distribuidoras y cooperativas",
      text: "Gerencias y juntas que quieren saber cuánto cuesta operar como operan hoy y qué inversión lo bajaría.",
      step: "Primer paso: una reunión de diagnóstico.",
    },
    {
      title: "Capital e instituciones financieras",
      text: "Fondos, bancos y sociedades administradoras que buscan inversiones de la transición con riesgo medido.",
      step: "Primer paso: conocer la tesis de inversión.",
    },
    {
      title: "Socios técnicos y multilaterales",
      text: "Ingenierías, proveedores de tecnología y organismos de desarrollo que quieren sumar capacidades.",
      step: "Primer paso: explorar una alianza.",
    },
  ],
  synthesis: {
    id: "sintesis",
    eyebrow: "Antes de conversar",
    title: "Trinomio en síntesis",
    text: "Quiénes somos, qué medimos y cómo trabajamos con cada distribuidora, en una sola lectura.",
    items: [
      {
        title: "Quiénes somos",
        text: "Una firma que nació en el mercado de capitales y hoy lleva su método a los portafolios de energía. No somos distribuidora, constructora ni vendedores de tecnología.",
      },
      {
        title: "Qué medimos",
        text: "Cuánto vale cada recurso de su sistema, qué límite le cuesta más y cuánto le cuesta un año malo, con los datos de su propia empresa.",
      },
      {
        title: "Cómo trabajamos",
        text: "Con EFI, en cinco pasos: mapa de escenarios, diagnóstico del costo actual, mapa de fronteras, plan de inversiones y estructuración.",
      },
      {
        title: "Hasta dónde llegamos",
        text: "Hasta el capital. Trinomio diagnostica, nuestra empresa especializada estructura y la entidad regulada coloca.",
      },
    ],
  },
  write: {
    title: "Escríbanos",
    text: "Respondemos en dos días hábiles. San José, Costa Rica.",
    motto: "Antes de invertir, comprender.",
    form: {
      name: "Nombre",
      organization: "Organización",
      message: "¿Qué le gustaría entender de su portafolio?",
      button: "Preparar el correo",
      hint: "Se abrirá su programa de correo con el mensaje listo para enviar. Si no se abre, escríbanos a la dirección de esta página.",
      subject: "Consulta desde 3nomio.com",
    },
  },
};

export const contactEn: ContactCopy = {
  hero: {
    eyebrow: "Contact",
    title: "Tell us what brings you to the conversation.",
    text: "Three paths, one conversation: understanding your portfolio before you decide.",
  },
  paths: [
    {
      title: "Distribution utilities and cooperatives",
      text: "Management teams and boards that want to know what it costs to operate the way they do today, and which investment would lower it.",
      step: "First step: a diagnostic meeting.",
    },
    {
      title: "Capital and financial institutions",
      text: "Funds, banks and fund managers looking for energy-transition investments with measured risk.",
      step: "First step: get to know the investment thesis.",
    },
    {
      title: "Technical and multilateral partners",
      text: "Engineering firms, technology suppliers and development organizations that want to combine capabilities.",
      step: "First step: explore a partnership.",
    },
  ],
  synthesis: {
    id: "synthesis",
    eyebrow: "Before we talk",
    title: "Trinomio in brief",
    text: "Who we are, what we measure and how we work with each utility, in a single read.",
    items: [
      {
        title: "Who we are",
        text: "A firm born in the capital markets that now brings their method to energy portfolios. We are not a utility, a builder or a technology vendor.",
      },
      {
        title: "What we measure",
        text: "What each resource in your system is worth, which limit costs you most and what a bad year costs you, using your own company's data.",
      },
      {
        title: "How we work",
        text: "With EFI, in five steps: scenario map, diagnosis of current cost, frontier map, investment plan and structuring.",
      },
      {
        title: "How far we go",
        text: "All the way to capital. Trinomio diagnoses, our specialized company structures and the regulated entity places the securities.",
      },
    ],
  },
  write: {
    title: "Write to us",
    text: "We reply within two business days. San José, Costa Rica.",
    motto: "Understand before you invest.",
    form: {
      name: "Name",
      organization: "Organization",
      message: "What would you like to understand about your portfolio?",
      button: "Prepare the email",
      hint: "Your email program will open with the message ready to send. If it does not open, write to the address on this page.",
      subject: "Inquiry from 3nomio.com",
    },
  },
};
