export interface CaseStudyItem {
  id: string;
  category: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover-top" | "contain";
  imageBg?: string;
  features: string[];
  featured?: boolean;
}

export const caseStudiesData = {
  eyebrow: "Casos reales",
  titleBefore: "Proyectos diseñados y ",
  titleItalic: "en producción",
  subtitle:
    "Webs profesionales, plataformas con inteligencia artificial, invitaciones digitales y sistemas completos de gestión.",
  cases: [
    {
      id: "restoit-la-isla",
      category: "Gestión & Bot WhatsApp",
      name: "RestoIT — Pizzería La Isla",
      subtitle: "Plataforma integral gastronómica y atención automática",
      description:
        "Sistema completo para centralizar el menú, promociones, productos y panel de comandas por sector, conectado a un chatbot de WhatsApp que toma pedidos automáticamente y genera estadísticas de ventas y tiempos.",
      image: "/projects/restoit-laisla.jpg",
      imageAlt: "Panel de comandas RestoIT para Pizzería La Isla",
      features: [
        "Chatbot de pedidos en WhatsApp",
        "Comandas en vivo por sector",
        "Análisis de ventas y tiempos",
      ],
      featured: true,
    },
    {
      id: "informia",
      category: "Plataforma IA",
      name: "InformIA",
      subtitle: "Informes psicopedagógicos y baremos automáticos",
      description:
        "Plataforma para psicopedagogos que acelera la creación de informes evolutivos y de tests: analiza modelos propios con IA para redactar desde notas escritas o habladas, calcula resultados y baremos, y exporta directo a Word.",
      image: "/projects/informia.png",
      imageAlt: "Plataforma InformIA de gestión de informes clínicos",
      features: [
        "Redacción asistida con IA",
        "Cálculo automático de baremos",
        "Descarga directa en Word",
      ],
    },
    {
      id: "lashesbel",
      category: "Web & Agenda WhatsApp",
      name: "LashesBel",
      subtitle: "Web autoadministrable para estudio de cejas y pestañas",
      description:
        "Sitio profesional donde se actualizan fácilmente horarios, precios y reseñas. Muestra galería de trabajos realizados, lista de servicios, reseñas reales y solicitud directa de turnos por WhatsApp.",
      image: "/projects/lashesbel.jpg",
      imageAlt: "Web profesional LashesBel con agenda de turnos",
      features: [
        "Horarios y precios editables",
        "Turnos directos por WhatsApp",
        "Galería y reseñas integradas",
      ],
    },
    {
      id: "espacio-octubre",
      category: "Salud Mental",
      name: "Espacio Octubre",
      subtitle: "Sitio institucional para consultorio interdisciplinario",
      description:
        "Web profesional para consultorio de salud mental presencial y virtual con información del espacio, disciplinas terapéuticas, preguntas frecuentes y contacto directo con cada profesional.",
      image: "/projects/espacio-octubre.jpg",
      imageAlt: "Sitio web de Espacio Octubre Salud Mental Integral",
      features: [
        "Contacto por profesional",
        "Disciplinas y servicios",
        "Turnos presenciales y virtuales",
      ],
    },
    {
      id: "volver-a-vernos",
      category: "Tarjetas Digitales",
      name: "Volver a vernos",
      subtitle: "Invitaciones digitales interactivas para eventos",
      description:
        "Tarjetas digitales personalizadas para casamientos, fiestas de 15 y eventos especiales con diseño editorial, música, fecha, itinerario completo, ubicación y confirmación de asistencia por WhatsApp.",
      image: "/projects/volver-a-vernos.jpg",
      imageAlt: "Invitación digital Volver a vernos para eventos",
      imageFit: "contain",
      imageBg: "#F3EFE6",
      features: [
        "Fecha, dirección e itinerario",
        "Diseño editorial con música",
        "Confirmación RSVP por WhatsApp",
      ],
    },
  ] as CaseStudyItem[],
};
