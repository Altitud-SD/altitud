export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export const aboutData = {
  eyebrow: "Nosotros",
  titleBefore: "Tecnología hecha con ",
  titleItalic: "criterio humano",
  titleAfter: " y sin vueltas",
  paragraphs: [
    "En Altitud somos un estudio de diseño e ingeniería de software en Buenos Aires. Trabajamos junto a pymes y empresas en crecimiento que superaron las planillas de cálculo, pero no quieren sistemas enlatados rígidos ni burocracia de consultora grande.",
    "Nos involucramos en entender cómo trabaja tu equipo de verdad para construir herramientas simples, rápidas y duraderas, con código 100% propio.",
  ],
  pillars: [
    {
      number: "01",
      title: "Conversación directa, sin intermediarios",
      description:
        "Hablás desde el día uno con las mismas personas que diseñan la interfaz y escriben el código.",
    },
    {
      number: "02",
      title: "Entregas quincenales que podés probar",
      description:
        "No desaparecemos por meses: cada dos semanas ves avances reales en funcionamiento.",
    },
    {
      number: "03",
      title: "Propiedad total y acompañamiento",
      description:
        "El software, la base de datos y el código fuente son 100% tuyos. Capacitamos a tu equipo paso a paso.",
    },
  ] as PillarItem[],
};
