export interface CaseGalleryItem {
  label: string;
  src: string;
  alt: string;
}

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
  gallery?: CaseGalleryItem[];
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
      slug: "la-isla",
      name: "La Isla",
      client: "Pizzería La Isla",
      forWhom: "Para Pizzería La Isla",
      country: "Argentina",
      service: "Plataforma de Gestión, Bot WhatsApp & Analítica IA",
      shortDescription:
        "Sistema centralizado de pedidos, bot en WhatsApp, panel analítico basado en datos, predicciones de demanda y un agente propio para consultar por el negocio.",
      subtitle:
        "Gestión integral de pedidos con bot en WhatsApp, panel analítico basado en datos, predicciones y agente propio de IA.",
      longDescription:
        "Desarrollamos una plataforma integral para Pizzería La Isla que centraliza la toma de pedidos, el catálogo de productos y promociones, el panel de comandas por sector y el control de caja junto a un chatbot de WhatsApp. Además, incorpora un panel analítico basado en datos reales con predicciones de ventas e insumos y un agente de IA propio para consultar sobre el rendimiento del negocio.",
      objective:
        "Ordenar el flujo completo de pedidos en horas pico, reducir errores entre atención y cocina, y brindar visibilidad estratégica con datos reales, pronósticos y asistencia inteligente.",
      solution:
        "Implementamos toma de pedidos web, bot automático en WhatsApp con derivación manual, comandas por sector, control de caja, panel de estadísticas con predicciones de demanda y un agente propio para responder consultas operativas del local.",
      positiveChanges: [
        "Toma automática de pedidos por WhatsApp con transición fluida a atención humana cuando se necesita.",
        "Panel analítico basado en datos reales con seguimiento de metas, margen bruto, ticket promedio y consumo de insumos.",
        "Módulo de predicciones de ventas y demanda proyectada de materias primas, junto a un agente propio de IA para consultar y obtener recomendaciones sobre el negocio.",
      ],
      image: "/projects/la-isla/la-isla-pedidos.jpg",
      imageAlt: "Toma de pedidos y catálogo digital",
      gallery: [
        {
          label: "Tomar pedido",
          src: "/projects/la-isla/la-isla-pedidos.jpg",
          alt: "Catálogo de productos y armado de pedidos",
        },
        {
          label: "Bot WhatsApp",
          src: "/projects/la-isla/la-isla-bot.jpg",
          alt: "Chatbot de WhatsApp y chat de atención en vivo",
        },
        {
          label: "Comandas",
          src: "/projects/la-isla/la-isla-comandas.jpg",
          alt: "Panel de comandas en tiempo real por sector",
        },
        {
          label: "Detalle y pagos",
          src: "/projects/la-isla/la-isla-detalle.jpg",
          alt: "Detalle de pedido y comprobante de transferencia",
        },
        {
          label: "Control de caja",
          src: "/projects/la-isla/la-isla-caja.jpg",
          alt: "Control de caja, desglose por medio de pago y movimientos",
        },
        {
          label: "Panel analítico",
          src: "/projects/la-isla/la-isla-estadisticas.jpg",
          alt: "Panel analítico con métricas de rendimiento, metas y consejos de IA",
        },
        {
          label: "Predicciones",
          src: "/projects/la-isla/la-isla-predicciones.jpg",
          alt: "Predicciones de facturación y demanda proyectada de insumos",
        },
      ],
      mockupType: "browser",
      mockupDomain: "laisla.altitud.dev",
      featured: true,
    },
    {
      slug: "informia",
      name: "Informia",
      client: "Profesionales de Psicopedagogía",
      forWhom: "Para consultorios de psicopedagogía",
      country: "Argentina",
      service: "Plataforma Web con IA & Cálculo Automatizado",
      shortDescription:
        "Plataforma inteligente para redactar informes evolutivos y de tests con cálculo automático de baremos y exportación a Word.",
      subtitle: "Redacción asistida por inteligencia artificial y cálculo automático de evaluaciones psicopedagógicas.",
      longDescription:
        "Informia es una herramienta especializada diseñada para agilizar el trabajo documental de psicopedagogos. Permite cargar modelos de informes propios que son analizados con inteligencia artificial para redactar nuevos documentos a partir de notas escritas o habladas, además de procesar datos de tests y exportar el documento final en formato Word.",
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
      imageAlt: "Plataforma de gestión de informes clínicos",
      gallery: [
        {
          label: "Panel de informes",
          src: "/projects/informia.png",
          alt: "Panel centralizado de pacientes, estado de revisión y acceso a cada informe",
        },
        {
          label: "Nuevo informe",
          src: "/projects/informia/informia-nuevo.png",
          alt: "Selector de tipo de informe y carga inicial de datos del paciente",
        },
        {
          label: "Datos y consultorio",
          src: "/projects/informia/informia-datos.png",
          alt: "Ficha de datos del informe con selección rápida del consultorio guardado",
        },
        {
          label: "Batería de tests",
          src: "/projects/informia/informia-tests.png",
          alt: "Carga guiada de subpruebas e índices con cálculo automático de baremos",
        },
        {
          label: "Evolución y objetivos",
          src: "/projects/informia/informia-evolucion.png",
          alt: "Registro clínico de avances y objetivos con dictado por voz integrado",
        },
        {
          label: "Informe final Word",
          src: "/projects/informia/informia-final.png",
          alt: "Edición asistida por inteligencia artificial y exportación directa a Word",
        },
        {
          label: "Mi perfil y modelos",
          src: "/projects/informia/informia-perfil.png",
          alt: "Configuración de firma digital y carga de modelos propios para adaptar el estilo",
        },
      ],
      mockupType: "browser",
      mockupDomain: "informia.altitud.dev",
    },
    {
      slug: "lashesbel",
      name: "Lashesbel",
      client: "Estudio Lashesbel",
      forWhom: "Para estudio de estética Lashesbel",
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
      image: "/projects/lashesbel/lashesbel-portada.jpg",
      imageAlt: "Web profesional con agenda de turnos",
      gallery: [
        {
          label: "Inicio",
          src: "/projects/lashesbel/lashesbel-portada.jpg",
          alt: "Portada principal con acceso directo a agenda",
        },
        {
          label: "Selección de turnos",
          src: "/projects/lashesbel/lashesbel-turnos.jpg",
          alt: "Calendario de turnos disponibles y solicitud por WhatsApp",
        },
        {
          label: "Galería de trabajos",
          src: "/projects/lashesbel/lashesbel-trabajos.jpg",
          alt: "Galería visual de trabajos realizados en cejas y pestañas",
        },
        {
          label: "Listado de precios",
          src: "/projects/lashesbel/lashesbel-servicios.jpg",
          alt: "Catálogo de tratamientos con precios actualizables y promos",
        },
        {
          label: "Reseñas",
          src: "/projects/lashesbel/lashesbel-resenas.jpg",
          alt: "Reseñas reales verificadas de Google Maps",
        },
        {
          label: "Contacto",
          src: "/projects/lashesbel/lashesbel-contacto.jpg",
          alt: "Ubicación del estudio, WhatsApp directo e Instagram",
        },
      ],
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
      image: "/projects/espacio-octubre/espacio-octubre-inicio.jpg",
      imageAlt: "Sitio web institucional de salud mental integral",
      gallery: [
        {
          label: "Inicio",
          src: "/projects/espacio-octubre/espacio-octubre-inicio.jpg",
          alt: "Portada principal con acceso a especialidades y turnos",
        },
        {
          label: "Nuestra historia",
          src: "/projects/espacio-octubre/espacio-octubre-historia.jpg",
          alt: "Historia del consultorio, valores y modalidad de atención",
        },
        {
          label: "Consultorios",
          src: "/projects/espacio-octubre/espacio-octubre-consultorios.jpg",
          alt: "Galería de espacios presenciales para niños, adolescentes y adultos",
        },
        {
          label: "Especialidades",
          src: "/projects/espacio-octubre/espacio-octubre-especialidades.jpg",
          alt: "Catálogo de disciplinas terapéuticas y consultas",
        },
        {
          label: "Equipo profesional",
          src: "/projects/espacio-octubre/espacio-octubre-equipo.jpg",
          alt: "Listado de profesionales con áreas principales y turno directo",
        },
        {
          label: "Preguntas frecuentes",
          src: "/projects/espacio-octubre/espacio-octubre-faq.jpg",
          alt: "Sección de preguntas frecuentes, horarios y modalidades",
        },
        {
          label: "Contacto",
          src: "/projects/espacio-octubre/espacio-octubre-contacto.jpg",
          alt: "Canales de atención, WhatsApp, Instagram y ubicación en mapa",
        },
      ],
      mockupType: "browser",
      mockupDomain: "espaciooctubre.com",
    },
    {
      slug: "volver-a-vernos",
      name: "Volver a vernos",
      client: "Volver a vernos (Organizadora de eventos)",
      forWhom: "Para la organizadora de eventos Volver a vernos",
      country: "Argentina",
      service: "Tarjetas Digitales Interactivas a Medida",
      shortDescription:
        "Diseñamos y desarrollamos invitaciones digitales personalizadas para los eventos de la organizadora Volver a vernos, con itinerario, mapas y confirmación por WhatsApp.",
      subtitle:
        "Invitaciones digitales a medida desarrolladas para la organizadora de eventos Volver a vernos.",
      longDescription:
        "Creamos tarjetas digitales interactivas para Volver a vernos, una organizadora de eventos especializada en casamientos, fiestas de 15 y celebraciones sociales. Cada invitación es diseñada y programada a medida por nuestro equipo con música ambiental, cuenta regresiva, itinerario, mapas, historia en fotos, sugerencias de música, regalos y confirmación de asistencia por WhatsApp.",
      objective:
        "Brindar a la organizadora de eventos un producto digital distintivo y personalizable para entregar a sus clientes, centralizando toda la información y confirmaciones desde el celular.",
      solution:
        "Desarrollamos invitaciones web mobile-first con diseño editorial a medida, cuenta regresiva en vivo, cronograma, integración con Google Maps y Calendar, lista de regalos, sugerencias musicales y confirmación de asistencia por WhatsApp.",
      positiveChanges: [
        "La organizadora ofrece a cada pareja o anfitrión una invitación digital única y completamente personalizada.",
        "Todos los detalles del evento (fecha, ubicación, itinerario, dress code, regalos y música) reunidos en un solo enlace.",
        "Confirmación rápida de asistencia y restricciones alimentarias directamente por WhatsApp.",
      ],
      image: "/projects/volver-a-vernos/vv-portada.jpg",
      imageAlt: "Invitación digital interactiva para eventos",
      gallery: [
        {
          label: "Portada",
          src: "/projects/volver-a-vernos/vv-portada.jpg",
          alt: "Portada editorial de bienvenida con fecha, lugar y música",
        },
        {
          label: "Confirmar asistencia",
          src: "/projects/volver-a-vernos/vv-confirmacion.jpg",
          alt: "Formulario de confirmación de asistencia conectado directo a WhatsApp",
        },
        {
          label: "Cuenta regresiva",
          src: "/projects/volver-a-vernos/vv-cuenta-regresiva.jpg",
          alt: "Contador en vivo de días, horas, minutos y segundos",
        },
        {
          label: "Itinerario",
          src: "/projects/volver-a-vernos/vv-itinerario.jpg",
          alt: "Cronograma detallado de momentos y horarios del evento",
        },
        {
          label: "Ubicación",
          src: "/projects/volver-a-vernos/vv-ubicacion.jpg",
          alt: "Direcciones de ceremonia y fiesta con acceso a mapa y calendario",
        },
        {
          label: "Nuestra historia",
          src: "/projects/volver-a-vernos/vv-historia.jpg",
          alt: "Galería interactiva de fotos y recuerdos",
        },
        {
          label: "Regalos",
          src: "/projects/volver-a-vernos/vv-regalos.jpg",
          alt: "Sección de obsequios con copiado rápido de alias",
        },
      ],
      mockupType: "mobile",
      mockupDomain: "volveravernos.events",
    },
  ] as CaseStudyItem[],
};
