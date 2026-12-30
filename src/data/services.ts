export interface ServiceItem {
  id: string;
  icon: "layout" | "smartphone" | "zap";
  title: string;
  description: string;
  points: string[];
}

export const servicesData = {
  eyebrow: "Servicios",
  titleBefore: "Soluciones claras para ",
  titleItalic: "ordenar",
  titleAfter: " tu negocio",
  subtitle:
    "Desde webs profesionales con turnos por WhatsApp hasta plataformas con IA y sistemas de gestión completos.",
  services: [
    {
      id: "webs-profesionales",
      icon: "layout",
      title: "Webs Profesionales & Turnos",
      description:
        "Sitios claros y autoadministrables para estudios, consultorios, comercios y eventos, listos para recibir consultas y reservas.",
      points: [
        "Carga simple de horarios, precios y reseñas",
        "Solicitud de turnos o confirmaciones por WhatsApp",
        "Diseño cuidado y adaptable a cualquier celular",
      ],
    },
    {
      id: "plataformas-ia",
      icon: "smartphone",
      title: "Plataformas a Medida & IA",
      description:
        "Sistemas web creados específicamente para tu flujo de trabajo, automatizando cálculos, documentos y tareas repetitivas.",
      points: [
        "Análisis con IA adaptado a tus propios modelos",
        "Cálculos automáticos y exportación directa a Word",
        "Paneles simples para usar desde cualquier dispositivo",
      ],
    },
    {
      id: "gestion-bots",
      icon: "zap",
      title: "Gestión Comercial & Bots WhatsApp",
      description:
        "Centralizá pedidos, catálogo, productos y métricas de rendimiento con atención automática en WhatsApp.",
      points: [
        "Chatbot de WhatsApp conectado a tu catálogo",
        "Panel de comandas, pedidos y caja en tiempo real",
        "Estadísticas claras de ventas, tiempos y demanda",
      ],
    },
  ] as ServiceItem[],
};
