export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  project: string;
  initials: string;
  color: string;
}

export const clientsData = {
  eyebrow: "Clientes & Reseñas",
  titleBefore: "Lo que dicen los equipos que ",
  titleItalic: "trabajan",
  titleAfter: " con nosotros",
  subtitle:
    "Construimos relaciones de largo plazo basadas en entregas claras y soporte cercano.",
  logos: [
    "Expreso Austral",
    "Centro San Martín",
    "Distribuidora del Plata",
    "Estudio Vega",
    "AgroNorte",
  ],
  reviews: [
    {
      id: "rev-1",
      quote:
        "“Antes cerrábamos las planillas de reparto a las nueve de la noche. Desde que implementamos la app y el panel de Altitud, todo el equipo termina a horario y sin errores de entrega.”",
      author: "Martín Ríos",
      role: "Gerente de Operaciones",
      company: "Expreso Austral",
      project: "Sistema de Logística",
      initials: "MR",
      color: "#4B89FF",
    },
    {
      id: "rev-2",
      quote:
        "“Lo que más valoramos fue hablar directo con quienes programaban el sistema. Entendieron cómo funcionaba nuestra clínica en dos charlas y en un mes ya teníamos el turnero activo.”",
      author: "Dra. Carolina Gómez",
      role: "Directora Médica",
      company: "Centro San Martín",
      project: "Turnero & Portal Web",
      initials: "CG",
      color: "#D9468F",
    },
    {
      id: "rev-3",
      quote:
        "“Probamos sistemas enlatados que nos obligaban a cambiar nuestra forma de vender. Con Altitud tuvimos una app simple para nuestros vendedores en la calle, con soporte real cuando hace falta.”",
      author: "Lucas Pereyra",
      role: "Socio Gerente",
      company: "Distribuidora del Plata",
      project: "App Offline & Stock",
      initials: "LP",
      color: "#0D9488",
    },
  ] as ClientReview[],
};
