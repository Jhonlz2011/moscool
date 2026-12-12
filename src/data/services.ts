export type ServiceLine = "linea-blanca" | "climatizacion";

export interface ServiceItem {
  id: string;
  line: ServiceLine;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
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
    tags: ["Split e Inverter", "Carga de gas", "Limpieza profunda"],
    image: "/assets/images/services/climatizacion.svg",
    imageAlt:
      "Mantenimiento técnico profundo de aire acondicionado Split Inverter a domicilio",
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
    tags: ["Sistema No-Frost", "Compresores", "Fugas y carga"],
    image: "/assets/images/services/refrigeracion.svg",
    imageAlt:
      "Revisión y reparación a domicilio de refrigeradora No-Frost de acero inoxidable",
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
    tags: ["Bombas de agua", "Rodamientos", "Suspensión y secado"],
    image: "/assets/images/services/lavado-secado.svg",
    imageAlt:
      "Servicio técnico a domicilio para lavadora y secadora automática residencial",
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
    tags: ["Calibración de llama", "Encendido eléctrico", "Hornos y fugas"],
    image: "/assets/images/services/cocinas-hornos.svg",
    imageAlt:
      "Calibración técnica de quemadores con llama azul limpia en cocina a gas",
    spanClass: "lg:col-span-7",
    whatsappMessage:
      "Hola, me comunico desde la web de Servicio Técnico Mendoza. Necesito revisión técnica para una cocina u horno.",
  },
];
