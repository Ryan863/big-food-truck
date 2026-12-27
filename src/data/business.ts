export const BUSINESS = {
  name: "Big Food Truck",
  subtitle: "Lanches e Porções",
  eyebrow: "PRAÇA MUNICIPAL • PINHEIRO PRETO - SC",
  phoneDisplay: "(49) 99176-9846",
  phoneHref: "tel:+5549991769846",
  whatsappNumber: "5549991769846",
  whatsappDirectUrl:
    "https://wa.me/5549991769846?text=Ol%C3%A1%21+Vim+pelo+site+do+Big+Food+Truck+e+gostaria+de+fazer+um+pedido.",
  whatsappCatalogUrl: "https://wa.me/c/5549991769846",
  instagramHandle: "@bigfoodtruck_pp",
  instagramUrl: "https://www.instagram.com/bigfoodtruck_pp/",
  address:
    "Av. Mal. Castelo Branco, 1258 — Centro / Praça Municipal de Pinheiro Preto, SC",
  addressShort: "Av. Mal. Castelo Branco, 1258 — Centro, Pinheiro Preto - SC",
  addressQuery:
    "Big Food Truck, 1258 Av. Mal. Castelo Branco, Pinheiro Preto - SC",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Big+Food+Truck%2C+1258+Av.+Mal.+Castelo+Branco%2C+Pinheiro+Preto+-+SC",
  googleMapsPlaceUrl:
    "https://www.google.com/maps/search/?api=1&query=Big+Food+Truck+Pinheiro+Preto+SC",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Big+Food+Truck,+1258+Av.+Mal.+Castelo+Branco,+Pinheiro+Preto+-+SC&output=embed",
  googleRating: {
    score: "5,0",
    numericScore: 5.0,
    reviewCount: 2,
  },
  hours: {
    days: "Segunda-feira a domingo",
    mainHours: "17h30 às 22h30",
    instagramHours: "17h30 às 23h30",
    notice:
      "Horário principal do cardápio: 17h30 às 22h30. Caso pretenda ir perto do fechamento, confirme pelo WhatsApp.",
  },
} as const;

export const ORDER_MODALITIES = [
  "Consumir no local",
  "Retirada no balcão",
  "Delivery",
] as const;

export type OrderModality = (typeof ORDER_MODALITIES)[number];

export const PAYMENT_METHODS = [
  "Pix",
  "Cartão de crédito",
  "Cartão de débito",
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
      "Consuma nas mesas ao ar livre da Praça Municipal, retire no balcão ou peça delivery em Pinheiro Preto.",
  },
  {
    id: "pagamento",
    title: "Pix, crédito e débito",
    description:
      "Pagamento facilitado via Pix ou cartões de crédito e débito no atendimento.",
  },
  {
    id: "estacionamento",
    title: "Estacionamento gratuito",
    description:
      "Vagas gratuitas na rua e no local na Av. Mal. Castelo Branco, 1258.",
  },
  {
    id: "acessibilidade",
    title: "Banheiro acessível para cadeirantes",
    description:
      "Estrutura preparada na praça para receber diferentes públicos com conforto.",
  },
  {
    id: "ambiente",
    title: "Famílias com crianças & grupos",
    description:
      "Ambiente ao ar livre em frente à Praça Municipal para reunir família e amigos.",
  },
];
