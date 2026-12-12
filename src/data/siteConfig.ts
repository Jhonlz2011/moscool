export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  phone: string;
  phoneFormatted: string;
  whatsappNumber: string;
  whatsappMessageDefault: string;
  email: string;
  city: string;
  country: string;
  serviceAreas: string[];
  warrantyPeriod: string;
  proformaValidity: string;
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
    dark: string;
    light: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Servicio Técnico Mendoza",
  legalName: "Servicio Técnico Mendoza",
  tagline: "Reparación, Mantenimiento e Instalación: Neveras, Lavadoras, Secadoras, Aires Acondicionados, Cocinas a Gas y Eléctricas",
  description: "Servicio técnico profesional a domicilio en Guayaquil, Samborondón y Durán. Diagnóstico claro, presupuesto formal y garantía por escrito.",
  url: "https://zelys.app",
  phone: "+593 99 006 8605",
  phoneFormatted: "+593 99 006 8605",
  whatsappNumber: "593990068605",
  whatsappMessageDefault: "Hola, me comunico desde la página web de Servicio Técnico Mendoza. Requiero asistencia técnica para un equipo.",
  email: "serviciotecnicomendoza789@gmail.com",
  city: "Guayaquil",
  country: "Ecuador",
  serviceAreas: [
    "Guayaquil",
    "Samborondón",
    "Durán",
  ],
  warrantyPeriod: "Garantía formal por escrito en mano de obra y repuestos instalados.",
  proformaValidity: "Presupuesto formal previo sin compromiso.",
  brandColors: {
    primary: "#041F44",
    secondary: "#B3BEC8",
    accent: "#34E6F6",
    dark: "#011232",
    light: "#F4F6F8",
  },
};

/** Single WhatsApp deep link used by every WhatsApp action on the site. */
export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessageDefault)}`;

/** One label per intent: used on every WhatsApp button. */
export const whatsappLabel = "Escríbenos por WhatsApp";
