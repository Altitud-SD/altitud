export interface ServiceItem {
  id: string;
  icon: "layout" | "smartphone" | "zap";
  title: string;
  description: string;
  points: string[];
  accentBg: string;
  accentText: string;
}

export const servicesData = {
  eyebrow: "Servicios",
  titleBefore: "Soluciones claras para ",
  titleItalic: "ordenar",
  titleAfter: " tu operación",
  subtitle:
    "Desarrollamos herramientas puntuales que resuelven cuellos de botella reales, sin módulos innecesarios.",
  services: [
    {
      id: "plataformas",
      icon: "layout",
      title: "Sistemas de Gestión a Medida",
      description:
        "Plataformas web para centralizar ventas, stock, clientes, obras o facturación en un solo lugar, reemplazando planillas sueltas.",
      points: [
        "Información en tiempo real y sin duplicados",
        "Permisos y roles claros por área o usuario",
        "Interfaz simple que tu equipo adopta rápido",
      ],
      accentBg: "#EAF4FF",
      accentText: "#4B89FF",
    },
    {
      id: "apps",
      icon: "smartphone",
      title: "Aplicaciones Web & Móviles",
      description:
        "Apps rápidas para celulares y tablets pensadas para vendedores en calle, choferes, técnicos o portales de autogestión para clientes.",
      points: [
        "Funciona en Android, iPhone y navegador",
        "Modo offline para depósitos o zonas sin señal",
        "Carga ágil, firmas digitales y notificaciones",
      ],
      accentBg: "#EEF2FF",
      accentText: "#6366F1",
    },
    {
      id: "automatizacion",
      icon: "zap",
      title: "Automatización & Integraciones",
      description:
        "Conectamos tus herramientas actuales (ARCA/AFIP, WhatsApp, Mercado Pago, bancos o ERP) para que los datos viajen solos.",
      points: [
        "Eliminás horas semanales de carga manual",
        "Confirmaciones y avisos automáticos por WhatsApp",
        "Reportes y alertas sin depender de nadie",
      ],
      accentBg: "#E6F7F4",
      accentText: "#0D9488",
    },
  ] as ServiceItem[],
};
