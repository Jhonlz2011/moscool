export interface FAQItem {
  question: string;
  answer: string;
}

// Single source of truth: rendered in FAQSection and published as FAQPage JSON-LD.
export const faqsData: FAQItem[] = [
  {
    question: "¿Cuánto cuesta la visita de revisión?",
    answer:
      "Tiene un valor accesible de diagnóstico en Guayaquil, Samborondón o Durán. Si apruebas la reparación, ese valor se abona al total del trabajo.",
  },
  {
    question: "¿Cómo agendo una visita a domicilio?",
    answer:
      "Escríbenos por WhatsApp indicando tu sector y la falla del equipo para coordinar el horario de atención.",
  },
  {
    question: "¿Cómo funciona la garantía por escrito?",
    answer:
      "Al terminar te entregamos un comprobante con el detalle del trabajo. Si el componente reparado presenta novedades dentro de la garantía, volvemos sin costo adicional.",
  },
];
