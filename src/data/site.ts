export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  contact: {
    phone: string;
    email: string;
    location: string;
    whatsappUrl: string;
    calendlyUrl: string;
  };
  navigation: NavItem[];
  footer: {
    copyright: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: "Altitud",
  brandTagline: "Estudio de Software a Medida",
  contact: {
    phone: "(+54) 11 5555-0192",
    email: "hola@altitud.dev",
    location: "Buenos Aires, Argentina",
    whatsappUrl:
      "https://wa.me/5491100000000?text=Hola%20Altitud,%20quiero%20conversar%20sobre%20un%20proyecto",
    calendlyUrl: "https://calendar.google.com",
  },
  navigation: [
    { label: "Servicios", href: "/#servicios" },
    { label: "Casos", href: "/#casos" },
    { label: "Clientes", href: "/#clientes" },
    { label: "Nosotros", href: "/#nosotros" },
  ],
  footer: {
    copyright: "© Altitud 2026. Software a medida diseñado y programado en Argentina.",
  },
};
