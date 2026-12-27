import { BUSINESS, type OrderModality, type PaymentMethod } from "./business";

export type MenuCategory = "lanches-pastel" | "porcoes" | "bebidas";

export type PortionSize = "P" | "M" | "Combo 300g";

export interface MenuCategoryTab {
  id: "todos" | MenuCategory;
  label: string;
}

export const MENU_TABS: MenuCategoryTab[] = [
  { id: "todos", label: "Todos" },
  { id: "lanches-pastel", label: "Lanches & Pastel" },
  { id: "porcoes", label: "Porções" },
  { id: "bebidas", label: "Bebidas" },
];

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  shortNote: string;
  sizes?: PortionSize[];
  // Campos opcionais comentados para preenchimento futuro pelo proprietário:
  // price?: number; // Ex.: 28.90 — enquanto omitido, exibe "Valor sob consulta no WhatsApp"
  // sizePrices?: Partial<Record<PortionSize, number>>; // Ex.: { P: 25, M: 38, "Combo 300g": 32 }
  // description?: string; // Descrição detalhada opcional
  price?: number;
  sizePrices?: Partial<Record<PortionSize, number>>;
  description?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "hamburgueres-lanches",
    name: "Hambúrgueres Raiz & Lanches",
    category: "lanches-pastel",
    categoryLabel: "Lanches & Pastel",
    image: "/images/menu-hamburguer.jpg",
    imageAlt: "Hambúrguer raiz artesanal suculento servido em tábua escura",
    shortNote:
      "Preparo na chapa na hora. Consulte os sabores disponíveis e valores no WhatsApp.",
  },
  {
    id: "pastel",
    name: "Pastel",
    category: "lanches-pastel",
    categoryLabel: "Lanches & Pastel",
    image: "/images/menu-pastel.jpg",
    imageAlt: "Pastéis dourados e crocantes recém-fritos sobre papel kraft",
    shortNote:
      "Pastel frito na hora. Consulte os sabores do dia e valores pelo WhatsApp.",
  },
  {
    id: "file-de-tilapia",
    name: "Filé de Tilápia",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/menu-tilapia.jpg",
    imageAlt: "Porção de filé de tilápia empanado dourado com limão",
    shortNote:
      "Porção servida em opção P, M ou Combo 300g. Valores sob consulta.",
    sizes: ["P", "M", "Combo 300g"],
  },
  {
    id: "polenta-com-queijo",
    name: "Polenta com Queijo",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/menu-polenta.jpg",
    imageAlt: "Porção de polenta frita crocante coberta com queijo derretido",
    shortNote:
      "Porção servida em opção P, M ou Combo 300g. Valores sob consulta.",
    sizes: ["P", "M", "Combo 300g"],
  },
  {
    id: "batata-frita",
    name: "Batata Frita",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/menu-batata.jpg",
    imageAlt: "Porção de batata frita dourada e crocante em bandeja escura",
    shortNote:
      "Porção servida em opção P, M ou Combo 300g. Valores sob consulta.",
    sizes: ["P", "M", "Combo 300g"],
  },
  {
    id: "queijo-frito",
    name: "Queijo Frito",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/menu-queijo.jpg",
    imageAlt: "Porção de queijo frito empanado dourado com queijo derretido",
    shortNote:
      "Porção servida em opção P, M ou Combo 300g. Valores sob consulta.",
    sizes: ["P", "M", "Combo 300g"],
  },
  {
    id: "chopp",
    name: "Chopp",
    category: "bebidas",
    categoryLabel: "Bebidas",
    image: "/images/menu-bebidas.jpg",
    imageAlt: "Copo alto gelado de chopp dourado com colarinho cremoso",
    shortNote:
      "Chopp gelado para acompanhar lanches e porções. Valores sob consulta.",
  },
  {
    id: "refrigerantes",
    name: "Refrigerantes",
    category: "bebidas",
    categoryLabel: "Bebidas",
    image: "/images/menu-refrigerantes.jpg",
    imageAlt: "Copo de vidro gelado com refrigerante, gelo e limão",
    shortNote:
      "Informe o sabor de sua preferência nas observações para confirmar disponibilidade.",
  },
  {
    id: "outras-bebidas",
    name: "Outras Bebidas",
    category: "bebidas",
    categoryLabel: "Bebidas",
    image: "/images/menu-bebidas.jpg",
    imageAlt: "Bebida gelada servida no balcão do food truck à noite",
    shortNote:
      "Consulte outras opções de bebidas disponíveis no momento pelo WhatsApp.",
  },
];

export function formatPriceLabel(item: MenuItem, size?: PortionSize): string {
  const resolvedPrice =
    size && item.sizePrices?.[size] !== undefined
      ? item.sizePrices[size]
      : item.price;

  if (typeof resolvedPrice === "number" && Number.isFinite(resolvedPrice)) {
    return resolvedPrice.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return "Valor sob consulta no WhatsApp";
}

export interface OrderSummaryItem {
  name: string;
  size?: PortionSize;
  quantity: number;
}

export interface WhatsAppOrderPayload {
  items: OrderSummaryItem[];
  modality: OrderModality;
  paymentMethod: PaymentMethod;
  notes?: string;
  deliveryAddress?: string;
}

export function buildWhatsAppOrderUrl(payload: WhatsAppOrderPayload): string {
  const lines: string[] = [
    `Olá, ${BUSINESS.name}! Vim pelo site e gostaria de confirmar este pedido:`,
    "",
    "*Itens:*",
  ];

  payload.items.forEach((item, index) => {
    const sizePart = item.size ? ` (${item.size})` : "";
    lines.push(`${index + 1}. ${item.quantity}x ${item.name}${sizePart}`);
  });

  lines.push("");
  lines.push(`*Modalidade:* ${payload.modality}`);

  if (
    (payload.modality === "Delivery" ||
      payload.modality === "Delivery sem contato") &&
    payload.deliveryAddress?.trim()
  ) {
    lines.push(`*Endereço / Referência:* ${payload.deliveryAddress.trim()}`);
  }

  lines.push(`*Forma de pagamento:* ${payload.paymentMethod}`);

  if (payload.notes?.trim()) {
    lines.push(`*Observações:* ${payload.notes.trim()}`);
  }

  lines.push("");
  lines.push("Poderia me confirmar disponibilidade e valores, por favor?");

  const encoded = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encoded}`;
}
