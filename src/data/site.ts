export const site = {
  name: "Transportes Miranda",
  legalName: "Transportes Miranda",
  owner: "Manuel Francisco Miranda Burgos",
  tagline: "Transporte de carga por carretera en el sur de Chile",
  phone: "+56990762048",
  phoneDisplay: "+56 9 9076 2048",
  whatsappNumber: "56990762048",
  city: "Lanco",
  region: "Región de Los Ríos",
  country: "Chile",
  url: "https://transportesmiranda.cl",
  foundingLocation: "Lanco, Región de Los Ríos, Chile",
  truck: {
    brand: "Chevrolet",
    model: "NQR",
    plate: "919",
    bodyType: "Carrocería cerrada (furgón)",
  },
  coverage: [
    "Lanco",
    "Panguipulli",
    "Valdivia",
    "Los Lagos",
    "Máfil",
    "Villarrica",
    "Temuco",
    "Región de Los Ríos",
    "Región de La Araucanía",
  ],
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Flota", href: "#flota" },
    { label: "Cobertura", href: "#cobertura" },
    { label: "Contacto", href: "#contacto" },
  ],
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
