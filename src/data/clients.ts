export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
}

export const clientsData = {
  eyebrow: "Clientes & Reseñas",
  titleBefore: "Equipos y profesionales que ",
  titleItalic: "confían",
  titleAfter: " en nuestro trabajo",
  subtitle:
    "Cada proyecto nace de entender el día a día real de quien lo va a usar.",
  logos: [
    "Pizzería La Isla",
    "LashesBel",
    "Espacio Octubre",
    "InformIA",
    "Volver a vernos",
  ],
  reviews: [
    {
      id: "rev-laisla",
      quote:
        "“Centralizar el menú, las promociones y los pedidos del bot de WhatsApp en el panel de comandas nos ordenó la cocina por completo. Ahora vemos tiempos y ventas al instante.”",
      author: "Equipo La Isla",
      role: "RestoIT",
      company: "Pizzería La Isla",
      initials: "LI",
    },
    {
      id: "rev-lashesbel",
      quote:
        "“Puedo cargar mis horarios, precios y trabajos realizados de forma súper simple, y mis clientas eligen día y horario para pedirme turno directo por WhatsApp.”",
      author: "Belén",
      role: "Fundadora",
      company: "LashesBel",
      initials: "LB",
    },
    {
      id: "rev-octubre",
      quote:
        "“Necesitábamos una web cálida y clara donde los pacientes encuentren nuestras disciplinas, sepan cómo trabajamos y puedan contactar directo con cada profesional.”",
      author: "Equipo Espacio Octubre",
      role: "Salud Mental Integral",
      company: "Bernal",
      initials: "EO",
    },
  ] as ClientReview[],
};
