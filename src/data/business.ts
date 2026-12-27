export const BUSINESS = {
  name: "Big Food Truck",
  subtitle: "Lanches e Porções",
  eyebrow: "PRAÇA DE PINHEIRO PRETO - SC • LANCHES E PORÇÕES",
  phoneDisplay: "(49) 99176-9846",
  phoneHref: "tel:+5549991769846",
  whatsappNumber: "5549991769846",
  whatsappDirectUrl:
    "https://wa.me/5549991769846?text=Ol%C3%A1%21+Vim+pelo+site+do+Big+Food+Truck+e+gostaria+de+fazer+um+pedido.",
  whatsappCatalogUrl: "https://wa.me/c/5549991769846",
  instagramHandle: "@bigfoodtruck_pp",
  instagramUrl: "https://www.instagram.com/bigfoodtruck_pp/",
  address: "Av. Mal. Castelo Branco — Centro / Praça de Pinheiro Preto, SC",
  addressQuery: "Big Food Truck, Av. Mal. Castelo Branco, Centro, Pinheiro Preto - SC",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Big+Food+Truck%2C+Av.+Mal.+Castelo+Branco%2C+Centro%2C+Pinheiro+Preto+-+SC",
  googleMapsPlaceUrl:
    "https://www.google.com/maps/search/?api=1&query=Big+Food+Truck+Pinheiro+Preto+SC",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Big+Food+Truck,+Av.+Mal.+Castelo+Branco,+Centro,+Pinheiro+Preto+-+SC&output=embed",
  googleRating: {
    score: "5,0",
    numericScore: 5.0,
    reviewCount: 2,
  },
  hours: {
    days: "Segunda-feira a domingo",
    instagramHours: "17h30 às 23h30",
    googleMapsHours: "18h00 às 22h30",
    notice:
      "Recomendamos confirmar pelo WhatsApp caso pretenda ir bem no início ou perto do fechamento.",
  },
} as const;

export const ORDER_MODALITIES = [
  "Consumir no local",
  "Retirada (takeout)",
  "Delivery",
  "Delivery sem contato",
] as const;

export type OrderModality = (typeof ORDER_MODALITIES)[number];

export const PAYMENT_METHODS = [
  "Cartão de crédito",
  "Cartão de débito",
  "Aproximação (NFC)",
] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export interface StructureFeature {
  id: string;
  title: string;
  description: string;
}

export const STRUCTURE_FEATURES: StructureFeature[] = [
  {
    id: "atendimento",
    title: "No local, retirada & delivery",
    description:
      "Consuma na praça, retire no balcão (takeout) ou peça via delivery, incluindo entrega sem contato.",
  },
  {
    id: "acessibilidade",
    title: "Banheiro acessível para cadeirantes",
    description:
      "Estrutura preparada na praça para receber diferentes públicos com conforto.",
  },
  {
    id: "estacionamento",
    title: "Estacionamento gratuito",
    description:
      "Vagas gratuitas na rua e no local para quem vem de carro buscar ou ficar na praça.",
  },
  {
    id: "ambiente",
    title: "Famílias com crianças & grupos",
    description:
      "Ambiente descontraído ao ar livre na Praça de Pinheiro Preto para reunir família e amigos.",
  },
  {
    id: "pagamento",
    title: "Crédito, débito e aproximação (NFC)",
    description:
      "Pagamento prático com cartões de crédito, cartões de débito e aproximação por NFC.",
  },
];
