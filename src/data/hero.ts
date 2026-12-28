export interface HeroHighlight {
  label: string;
  detail: string;
}

export interface HeroData {
  eyebrow: string;
  headline: {
    before: string;
    italicBlue: string;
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
}

export const heroData: HeroData = {
  eyebrow: "Software a medida • Buenos Aires",
  headline: {
    before: "Creamos el software que tu empresa necesita para ",
    italicBlue: "trabajar más simple",
    after: ".",
  },
  subtitle:
    "Diseñamos y programamos plataformas web, aplicaciones móviles y automatizaciones claras, pensadas para la forma real en que opera tu equipo.",
  ctaPrimary: {
    label: "Pedir presupuesto",
    href: "#contacto",
  },
  ctaSecondary: {
    label: "Ver casos reales",
    href: "#casos",
  },
  highlights: [
    {
      label: "100% código propio",
      detail: "Sin licencias atadas ni costos por usuario.",
    },
    {
      label: "Avances cada 15 días",
      detail: "Probás el sistema funcionando desde el primer mes.",
    },
    {
      label: "Trato directo",
      detail: "Hablás mano a mano con quienes diseñan y programan.",
    },
  ],
};
