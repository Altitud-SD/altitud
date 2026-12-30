export interface HeroHighlight {
  label: string;
  detail: string;
}

export interface HeroShowcaseItem {
  id: string;
  tabLabel: string;
  slug: string;
  image: string;
  imageAlt: string;
  badgeTitle: string;
  badgeSubtitle: string;
  badgeMeta: string;
}

export interface HeroData {
  eyebrow: string;
  headline: {
    before: string;
    italicHighlight: string;
    after: string;
  };
  subtitle: string;
  ctaPrimary: {
    label: string;
    href: string;
  };
  ctaSecondary: {
    label: string;
    href: string;
  };
  highlights: HeroHighlight[];
  showcase: HeroShowcaseItem[];
}

export const heroData: HeroData = {
  eyebrow: "Estudio de Software · Buenos Aires",
  headline: {
    before: "Software que se adapta a tu empresa, ",
    italicHighlight: "no al revés",
    after: ".",
  },
  subtitle:
    "Diseñamos plataformas con IA, sistemas de comandas con bots en WhatsApp y webs autoadministrables listas para operar desde el primer día.",
  ctaPrimary: {
    label: "Solicitar propuesta",
    href: "#contacto",
  },
  ctaSecondary: {
    label: "Ver casos reales",
    href: "#casos",
  },
  highlights: [
    {
      label: "100% código propio",
      detail: "Sin licencias atadas.",
    },
    {
      label: "Entregas quincenales",
      detail: "Avances reales en vivo.",
    },
    {
      label: "Trato directo",
      detail: "Sin intermediarios.",
    },
  ],
  showcase: [
    {
      id: "restoit",
      tabLabel: "RestoIT · La Isla",
      slug: "restoit-la-isla",
      image: "/projects/restoit-laisla.jpg",
      imageAlt: "Panel de comandas RestoIT para Pizzería La Isla",
      badgeTitle: "Bot WhatsApp · Pedido #5",
      badgeSubtitle: "En preparación · Pizzería",
      badgeMeta: "Comanda en vivo",
    },
    {
      id: "informia",
      tabLabel: "InformIA · Salud",
      slug: "informia",
      image: "/projects/informia.png",
      imageAlt: "Plataforma InformIA de informes psicopedagógicos",
      badgeTitle: "Baremos calculados",
      badgeSubtitle: "Informe listo en Word",
      badgeMeta: "IA Aplicada",
    },
    {
      id: "lashesbel",
      tabLabel: "LashesBel · Agenda",
      slug: "lashesbel",
      image: "/projects/lashesbel.jpg",
      imageAlt: "Web profesional LashesBel con turnos por WhatsApp",
      badgeTitle: "Turno solicitado",
      badgeSubtitle: "Confirmación directa WhatsApp",
      badgeMeta: "Web Autoadministrable",
    },
  ],
};
