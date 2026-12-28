export interface CaseStudyItem {
  id: string;
  industry: string;
  client: string;
  title: string;
  before: string;
  solution: string;
  metricValue: string;
  metricLabel: string;
  accentColor: string;
}

export const caseStudiesData = {
  eyebrow: "Casos de éxito",
  titleBefore: "Resultados concretos en ",
  titleItalic: "empresas reales",
  subtitle:
    "Algunos proyectos que diseñamos junto a equipos que necesitaban dejar atrás el caos operativo.",
  cases: [
    {
      id: "expreso-austral",
      industry: "Logística & Flotas",
      client: "Expreso Austral",
      title: "Control de despachos y app para choferes",
      before:
        "4 horas diarias perdidas coordinando entregas por WhatsApp y cruzando planillas de Excel.",
      solution:
        "App móvil con confirmación en ruta y tablero central en vivo para el equipo de tráfico.",
      metricValue: "3.5 hs/día",
      metricLabel: "ahorradas por operador",
      accentColor: "#4B89FF",
    },
    {
      id: "centro-san-martin",
      industry: "Salud & Clínicas",
      client: "Centro Médico San Martín",
      title: "Turnero automático por WhatsApp y portal web",
      before:
        "Más de 500 llamados diarios saturando la recepción y ausentismo por falta de recordatorios.",
      solution:
        "Sistema de reserva, reprogramación y recordatorios automáticos sincronizado con cada consultorio.",
      metricValue: "70%",
      metricLabel: "de turnos autogestionados 24/7",
      accentColor: "#D9468F",
    },
    {
      id: "distribuidora-plata",
      industry: "Comercializadora",
      client: "Distribuidora del Plata",
      title: "Stock multi-depósito y app de preventistas",
      before:
        "Quiebres de stock y ventas duplicadas por falta de sincronización entre calle y depósito.",
      solution:
        "App con modo offline para vendedores conectada directo a inventario y facturación automática.",
      metricValue: "0 errores",
      metricLabel: "en carga y reserva de mercadería",
      accentColor: "#F59E0B",
    },
    {
      id: "estudio-vega",
      industry: "Servicios Profesionales",
      client: "Estudio Vega & Asoc.",
      title: "Portal privado de clientes y vencimientos",
      before:
        "Consultas constantes por mail y teléfono para conocer el estado de trámites y documentación.",
      solution:
        "Portal web a medida con historial documental, estados en vivo y alertas tempranas automáticas.",
      metricValue: "-60%",
      metricLabel: "consultas operativas repetitivas",
      accentColor: "#6366F1",
    },
  ] as CaseStudyItem[],
};
