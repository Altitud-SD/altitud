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
  featureLabel: string;
  projectLabel: string;
}

export interface HeroData {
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
  headline: {
    before: "Soluciones que se adaptan a tu empresa, ",
    italicHighlight: "no al revés",
    after: ".",
  },
  subtitle:
    "Desarrollamos plataformas web, aplicaciones e integraciones con automatizaciones e inteligencia artificial para optimizar la eficiencia de tu operación desde el día uno.",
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
      id: "local-gastronomico",
      tabLabel: "Local gastronómico",
      slug: "la-isla",
      image: "/projects/la-isla/la-isla-pedidos.jpg",
      imageAlt: "Sistema de pedidos y catálogo digital",
      featureLabel: "Pedidos, bot y analítica",
      projectLabel: "La Isla",
    },
    {
      id: "profesional-salud",
      tabLabel: "Profesional de la salud",
      slug: "informia",
      image: "/projects/informia.png",
      imageAlt: "Plataforma de informes automáticos",
      featureLabel: "Informes automatizados",
      projectLabel: "InformIa",
    },
    {
      id: "estudio-estetica",
      tabLabel: "Estudio de estética",
      slug: "lashesbel",
      image: "/projects/lashesbel.jpg",
      imageAlt: "Web profesional con sistema de turnos",
      featureLabel: "Turnos por WhatsApp",
      projectLabel: "LashesBel",
    },
    {
      id: "consultorio",
      tabLabel: "Consultorio",
      slug: "espacio-octubre",
      image: "/projects/espacio-octubre.jpg",
      imageAlt: "Sitio web institucional de salud",
      featureLabel: "Presencia institucional",
      projectLabel: "Espacio Octubre",
    },
  ],
};
