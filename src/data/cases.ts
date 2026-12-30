export interface CaseStudyItem {
  slug: string;
  name: string;
  client: string;
  forWhom: string;
  country: string;
  service: string;
  shortDescription: string;
  subtitle: string;
  longDescription: string;
  objective: string;
  solution: string;
  positiveChanges: string[];
  image: string;
  imageAlt: string;
  mockupType: "browser" | "mobile";
  mockupDomain: string;
  featured?: boolean;
}

export const caseStudiesData = {
  eyebrow: "Casos de éxito",
  titleBefore: "Impulsando ",
  titleItalic: "empresas",
  subtitle:
    "Proyectos desarrollados a medida para optimizar procesos operativos, fortalecer la presencia digital y escalar cada negocio.",
  cases: [
    {
      slug: "restoit-la-isla",
      name: "RestoIT",
      client: "Pizzería La Isla",
      forWhom: "Para Pizzería La Isla",
      country: "Argentina",
      service: "Plataforma de Gestión & Chatbot WhatsApp",
      shortDescription:
        "Sistema centralizado de menú, comandas en tiempo real, pedidos automáticos por WhatsApp y analítica operativa.",
      subtitle: "Centralización operativa, toma automática de pedidos por WhatsApp y análisis de rendimiento.",
      longDescription:
        "Desarrollamos una plataforma integral de gestión gastronómica adaptada a la operación diaria de Pizzería La Isla. El sistema unifica el catálogo de productos, la recepción automática de pedidos mediante un chatbot de WhatsApp, el panel de comandas por sector y reportes estadísticos sobre ventas y tiempos de despacho.",
      objective:
        "Ordenar el flujo completo de pedidos en horas pico, reducir errores de comunicación entre atención y cocina, y contar con métricas claras del rendimiento comercial.",
      solution:
        "Implementamos un panel web de comandas en tiempo real dividido por sectores junto a un asistente automatizado en WhatsApp conectado directamente al menú, promociones, caja y repartidores.",
      positiveChanges: [
        "Atención automática y recepción de pedidos por WhatsApp sin demoras.",
        "Centralización del menú, precios, promociones y control de caja en un solo panel.",
        "Visibilidad de métricas clave sobre ventas, productos más pedidos y tiempos de preparación.",
      ],
      image: "/projects/restoit-laisla.jpg",
      imageAlt: "Panel de comandas RestoIT para Pizzería La Isla",
      mockupType: "browser",
      mockupDomain: "restoit.altitud.dev",
      featured: true,
    },
    {
      slug: "informia",
      name: "InformIA",
      client: "Profesionales de Psicopedagogía",
      forWhom: "Para consultorios de psicopedagogía",
      country: "Argentina",
      service: "Plataforma Web con IA & Cálculo Automatizado",
      shortDescription:
        "Plataforma inteligente para redactar informes evolutivos y de tests con cálculo automático de baremos y exportación a Word.",
      subtitle: "Redacción asistida por inteligencia artificial y cálculo automático de evaluaciones psicopedagógicas.",
      longDescription:
        "InformIA es una herramienta especializada diseñada para agilizar el trabajo documental de psicopedagogos. Permite cargar modelos de informes propios que son analizados con inteligencia artificial para redactar nuevos documentos a partir de notas escritas o habladas, además de procesar datos de tests y exportar el documento final en formato Word.",
      objective:
        "Reducir drásticamente el tiempo destinado a la redacción manual de informes evolutivos y evitar errores en el cálculo de puntajes y baremos clínicos.",
      solution:
        "Creamos una aplicación web con análisis de plantillas propias mediante IA, carga guiada de puntuaciones de tests con cálculo automático de resultados/baremos y generación directa de archivos Word listos para descargar.",
      positiveChanges: [
        "Redacción ágil de informes evolutivos a partir de notas breves escritas o dictadas.",
        "Cálculo automático y preciso de resultados y baremos de cada evaluación.",
        "Descarga inmediata del informe terminado en Word manteniendo el estilo profesional del especialista.",
      ],
      image: "/projects/informia.png",
      imageAlt: "Plataforma InformIA de gestión de informes clínicos",
      mockupType: "browser",
      mockupDomain: "informia.altitud.dev",
    },
    {
      slug: "lashesbel",
      name: "LashesBel",
      client: "Estudio LashesBel",
      forWhom: "Para estudio de estética LashesBel",
      country: "Argentina",
      service: "Web Autoadministrable & Agenda WhatsApp",
      shortDescription:
        "Sitio web profesional con gestión simple de horarios, precios, trabajos realizados, reseñas y reserva de turnos por WhatsApp.",
      subtitle: "Presencia digital autoadministrable orientada a mostrar trabajos reales y convertir visitas en turnos.",
      longDescription:
        "Diseñamos una web profesional pensada para que el estudio pueda actualizar sus horarios disponibles, lista de precios y reseñas de forma simple y autónoma. El sitio exhibe la galería de trabajos realizados, los servicios detallados y permite a cada clienta elegir día y horario para enviar su reserva directo por WhatsApp.",
      objective:
        "Centralizar las consultas frecuentes sobre precios y disponibilidad y ofrecer una experiencia elegante para reservar turnos sin idas y vueltas.",
      solution:
        "Desarrollamos un sitio web adaptable con panel simple para editar horarios, precios y reseñas, conectado a un selector interactivo de turnos que genera el mensaje listo para confirmar por WhatsApp.",
      positiveChanges: [
        "Actualización rápida y autónoma de horarios disponibles, tarifas y reseñas.",
        "Presentación clara de trabajos realizados, servicios e información de contacto.",
        "Solicitud directa de turnos por WhatsApp con día, horario y servicio preseleccionados.",
      ],
      image: "/projects/lashesbel.jpg",
      imageAlt: "Web profesional LashesBel con agenda de turnos",
      mockupType: "browser",
      mockupDomain: "lashesbel.com",
    },
    {
      slug: "espacio-octubre",
      name: "Espacio Octubre",
      client: "Consultorio Espacio Octubre",
      forWhom: "Para consultorio Espacio Octubre",
      country: "Argentina",
      service: "Sitio Web Institucional de Salud",
      shortDescription:
        "Web profesional para consultorio interdisciplinario con detalle de disciplinas, equipo y contacto directo con cada profesional.",
      subtitle: "Plataforma informativa clara para conectar pacientes con profesionales de salud mental presencial y virtual.",
      longDescription:
        "Construimos el sitio institucional de Espacio Octubre, un consultorio de salud mental integral ubicado en Bernal que brinda atención presencial y virtual. La web organiza de manera clara las disciplinas terapéuticas, el perfil del equipo interdisciplinario, preguntas frecuentes e información de contacto directo.",
      objective:
        "Brindar un canal institucional cálido y confiable donde los pacientes comprendan el enfoque del consultorio y accedan fácilmente al contacto de cada profesional.",
      solution:
        "Diseñamos una arquitectura web clara y accesible con secciones dedicadas a especialidades, equipo profesional, modalidad de atención, preguntas frecuentes y derivación directa a turnos.",
      positiveChanges: [
        "Acceso directo y ordenado al contacto de cada profesional del consultorio.",
        "Presentación formal de las disciplinas, modalidades de atención e historia del espacio.",
        "Mejor orientación inicial para nuevos pacientes antes de su primera consulta.",
      ],
      image: "/projects/espacio-octubre.jpg",
      imageAlt: "Sitio web de Espacio Octubre Salud Mental Integral",
      mockupType: "browser",
      mockupDomain: "espaciooctubre.com",
    },
    {
      slug: "volver-a-vernos",
      name: "Volver a vernos",
      client: "Volver a vernos Eventos",
      forWhom: "Para invitaciones de eventos sociales",
      country: "Argentina",
      service: "Tarjetas Digitales Interactivas",
      shortDescription:
        "Invitaciones digitales personalizadas para casamientos y eventos con itinerario, ubicación y confirmación por WhatsApp.",
      subtitle: "Experiencia mobile-first para compartir todos los detalles de un evento y confirmar asistencia al instante.",
      longDescription:
        "Creamos tarjetas digitales a medida para casamientos, fiestas de 15 y celebraciones especiales bajo la propuesta de Volver a vernos. Cada invitación reúne en un formato elegante la fecha, el itinerario completo, la dirección con mapa, música ambiental e integración directa para confirmar asistencia por WhatsApp.",
      objective:
        "Reemplazar las invitaciones estáticas por una experiencia digital memorable, fácil de abrir desde cualquier celular y práctica para organizar confirmaciones.",
      solution:
        "Desarrollamos invitaciones web personalizadas con estética editorial, reproductor de música, cronograma del evento, enlaces de ubicación y botón de confirmación RSVP por WhatsApp.",
      positiveChanges: [
        "Toda la información clave del evento (fecha, horario, itinerario y dirección) en un único enlace.",
        "Confirmación de asistencia rápida y ordenada directamente por WhatsApp.",
        "Estética personalizada y adaptable a la identidad de cada celebración.",
      ],
      image: "/projects/volver-a-vernos.jpg",
      imageAlt: "Invitación digital Volver a vernos para eventos",
      mockupType: "mobile",
      mockupDomain: "volveravernos.events",
    },
  ] as CaseStudyItem[],
};
