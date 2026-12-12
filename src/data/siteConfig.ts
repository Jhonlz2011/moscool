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
  tagline:
    "Reparación y mantenimiento a domicilio de aires acondicionados, neveras, lavadoras, secadoras y cocinas.",
  description:
    "Servicio técnico profesional a domicilio en Guayaquil, Samborondón y Durán. Diagnóstico claro, presupuesto previo y garantía por escrito.",
  url: "https://zelys.app",
  phone: "+593 99 006 8605",
  phoneFormatted: "+593 99 006 8605",
  whatsappNumber: "593990068605",
  whatsappMessageDefault:
    "Hola, me comunico desde la web de Servicio Técnico Mendoza. Requiero asistencia técnica a domicilio.",
  email: "serviciotecnicomendoza789@gmail.com",
  city: "Guayaquil",
  country: "Ecuador",
  serviceAreas: ["Guayaquil", "Samborondón", "Durán"],
  warrantyPeriod: "Garantía formal por escrito en mano de obra y repuestos instalados.",
  proformaValidity: "Presupuesto claro antes de empezar.",
  brandColors: {
    primary: "#041F44",
    secondary: "#B3BEC8",
    accent: "#34E6F6",
    dark: "#050D1A",
    light: "#F4F7FA",
  },
};

export function buildWhatsappUrl(customMessage?: string): string {
  const msg = customMessage ?? siteConfig.whatsappMessageDefault;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export const whatsappHref = buildWhatsappUrl();
export const whatsappLabel = "Escríbenos por WhatsApp";
