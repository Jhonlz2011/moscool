export interface FAQItem {
  question: string;
  answer: string;
}

// Single source of truth: rendered in FAQSection and published as FAQPage JSON-LD.
export const faqsData: FAQItem[] = [
  {
    question: "¿Cuánto cuesta la revisión técnica a domicilio?",
    answer:
      "La visita técnica de diagnóstico en Guayaquil, Samborondón o Durán tiene un valor accesible de inspección. Si apruebas el presupuesto y se realiza el trabajo, dicho valor se abona o descuenta del costo total del servicio.",
  },
  {
    question: "¿Cómo solicito una visita técnica a mi domicilio?",
    answer:
      "Escríbenos por WhatsApp indicando tu sector y la falla que presenta tu equipo. Te responderemos a la brevedad para coordinar la visita técnica.",
  },
  {
    question: "¿Cómo funciona la garantía por escrito?",
    answer:
      "Al finalizar el trabajo te entregamos un comprobante donde se detallan las labores realizadas y la garantía del servicio. Si durante el periodo de garantía el componente reparado presenta alguna novedad, acudimos a tu domicilio a resolverlo sin costo adicional.",
  },
];
