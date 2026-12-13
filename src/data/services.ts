export type ServiceLine = "linea-blanca" | "climatizacion";

export interface SymptomChip {
  label: string;
  message: string;
}

export interface ServiceItem {
  id: string;
  line: ServiceLine;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  symptoms: SymptomChip[];
  imageAlt: string;
  spanClass: string;
  whatsappMessage: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "climatizacion",
    line: "climatizacion",
    title: "Aires Acondicionados",
    subtitle: "Split · Inverter · Ventana",
    category: "Climatización",
    description:
      "Cuando no enfría, gotea agua en tu habitación o necesita limpieza profunda.",
    symptoms: [
      {
        label: "No enfría bien",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi aire acondicionado no enfría bien y requiero revisión.",
      },
      {
        label: "Gotea agua",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi aire acondicionado gotea agua y requiero revisión.",
      },
      {
        label: "Limpieza profunda",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Deseo agendar limpieza profunda para mi aire acondicionado.",
      },
    ],
    imageAlt:
      "Esquema técnico de mantenimiento profundo de aire acondicionado Split Inverter",
    spanClass: "lg:col-span-7",
    whatsappMessage:
      "Hola, me comunico desde la web de Servicio Técnico Mendoza. Necesito revisión técnica para un aire acondicionado.",
  },
  {
    id: "refrigeracion",
    line: "linea-blanca",
    title: "Neveras y Congeladores",
    subtitle: "No-Frost · Side-by-Side",
    category: "Refrigeración",
    description:
      "Cuando congela arriba pero no enfría abajo, hace escarcha o falla el motor.",
    symptoms: [
      {
        label: "No enfría abajo",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi nevera no enfría en la parte de abajo y requiero revisión.",
      },
      {
        label: "Exceso de escarcha",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi refrigeradora presenta exceso de escarcha y requiero revisión.",
      },
      {
        label: "Falla de motor",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi nevera o congelador tiene falla en el motor y requiero revisión.",
      },
    ],
    imageAlt:
      "Esquema técnico de refrigeradora No-Frost y motocompresor sellado",
    spanClass: "lg:col-span-5",
    whatsappMessage:
      "Hola, me comunico desde la web de Servicio Técnico Mendoza. Necesito revisión técnica para una nevera o congelador.",
  },
  {
    id: "lavado-secado",
    line: "linea-blanca",
    title: "Lavadoras y Secadoras",
    subtitle: "Carga frontal · Superior",
    category: "Lavado y Secado",
    description:
      "Cuando no centrifuga, no desagua, golpea al girar o no calienta el secado.",
    symptoms: [
      {
        label: "No centrifuga",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi lavadora no centrifuga y requiero revisión.",
      },
      {
        label: "No bota el agua",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi lavadora no bota el agua y requiero revisión.",
      },
      {
        label: "Golpea o hace ruido",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi lavadora o secadora hace ruido fuerte al girar y requiero revisión.",
      },
    ],
    imageAlt:
      "Esquema técnico de tambor, suspensión y bomba de drenaje de lavadora automática",
    spanClass: "lg:col-span-5",
    whatsappMessage:
      "Hola, me comunico desde la web de Servicio Técnico Mendoza. Necesito revisión técnica para una lavadora o secadora.",
  },
  {
    id: "cocinas-hornos",
    line: "linea-blanca",
    title: "Cocinas y Hornos",
    subtitle: "A gas · Eléctricas · Empotrables",
    category: "Cocción",
    description:
      "Cuando la llama tizna las ollas, falla el chispómetro o hay olor a gas.",
    symptoms: [
      {
        label: "Tizna las ollas",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi cocina tiene llama amarilla que tizna las ollas y requiero calibración.",
      },
      {
        label: "Falla encendido",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. A mi cocina u horno le falla el encendido y requiero revisión.",
      },
      {
        label: "Olor o fuga de gas",
        message:
          "Hola, me comunico desde la web de Servicio Técnico Mendoza. Mi cocina presenta olor a gas y requiero revisión técnica.",
      },
    ],
    imageAlt:
      "Esquema técnico de calibración de llama azul, chispómetro y horno a gas",
    spanClass: "lg:col-span-7",
    whatsappMessage:
      "Hola, me comunico desde la web de Servicio Técnico Mendoza. Necesito revisión técnica para una cocina u horno.",
  },
];
