import { BUSINESS, type OrderModality, type PaymentMethod } from "./business";

export type MenuCategory = "lanches" | "porcoes" | "bebidas";

export type PortionSize = "P" | "M" | "G" | "Combo 300g";

export interface AddonOption {
  id: string;
  name: string;
  price?: number;
}

export const LANCHE_ADDONS: AddonOption[] = [
  { id: "hamburguer", name: "Hambúrguer", price: 7 },
  { id: "bacon", name: "Bacon" },
  { id: "calabresa", name: "Calabresa" },
  { id: "frango", name: "Frango" },
  { id: "cheddar", name: "Cheddar" },
];

export interface MenuCategoryTab {
  id: "todos" | MenuCategory;
  label: string;
}

export const MENU_TABS: MenuCategoryTab[] = [
  { id: "todos", label: "Todos" },
  { id: "lanches", label: "Lanches" },
  { id: "porcoes", label: "Porções" },
  { id: "bebidas", label: "Bebidas" },
];

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  image?: string;
  imageAlt?: string;
  shortNote: string;
  onSiteOnly?: boolean;
  sizes?: PortionSize[];
  price?: number;
  sizePrices?: Partial<Record<PortionSize, number>>;
  description?: string;
  featured?: boolean;
  badge?: string;
  allowAddons?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  // LANCHES (14)
  {
    id: "x-salada",
    name: "X-Salada",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-salada.jpg",
    imageAlt: "X-Salada raiz em pão liso prensado com alface, tomate, milho, ervilha, presunto e queijo",
    shortNote:
      "Pão, hambúrguer, muçarela, presunto, milho, ervilha, alface e tomate.",
    price: 22,
    allowAddons: true,
  },
  {
    id: "x-bacon",
    name: "X-Bacon",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-bacon.jpg",
    imageAlt: "X-Bacon raiz em pão liso prensado com bacon crocante e queijo derretido",
    shortNote:
      "Pão, hambúrguer, bacon, muçarela, presunto, milho, alface e tomate.",
    price: 35,
    allowAddons: true,
  },
  {
    id: "x-calabresa",
    name: "X-Calabresa",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-calabresa.jpg",
    imageAlt: "X-Calabresa raiz em pão liso prensado com rodelas de calabresa na chapa",
    shortNote:
      "Pão, hambúrguer, calabresa, muçarela, presunto, milho, alface e tomate.",
    price: 35,
    allowAddons: true,
  },
  {
    id: "x-egg",
    name: "X-Egg",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-egg.jpg",
    imageAlt: "X-Egg raiz em pão liso prensado com ovo na chapa, milho, presunto e queijo",
    shortNote:
      "Pão, maionese, hambúrguer, ovo, muçarela, presunto, milho e tomate.",
    price: 25,
    allowAddons: true,
  },
  {
    id: "x-file-acebolado",
    name: "X-Filé Acebolado",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-file.jpg",
    imageAlt: "X-Filé Acebolado em pão liso prensado com tiras de filé, cebola, muçarela e pepino",
    shortNote: "Pão, filé, muçarela, tomate e pepino.",
    price: 40,
    allowAddons: true,
  },
  {
    id: "x-calabacon",
    name: "X-Calabacon",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-calabacon.jpg",
    imageAlt: "X-Calabacon raiz em pão liso prensado com bacon crocante e calabresa",
    shortNote:
      "Pão, maionese, hambúrguer, calabresa, bacon, muçarela, presunto, alface e tomate.",
    price: 40,
    allowAddons: true,
  },
  {
    id: "x-super-frango",
    name: "X-Super Frango",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-super-frango.jpg",
    imageAlt: "X-Super Frango em pão liso prensado com filé de frango, hambúrguer, bacon e cheddar",
    shortNote:
      "Pão, maionese, hambúrguer, filé de frango, bacon, muçarela, presunto, cheddar, alface e tomate.",
    price: 40,
    allowAddons: true,
  },
  {
    id: "x-tudo",
    name: "X-Tudo",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-tudo.jpg",
    imageAlt: "X-Tudo completo em pão liso prensado com bacon, calabresa, frango, ovo de codorna e cheddar",
    shortNote:
      "Pão, hambúrguer, bacon, calabresa, frango, ovo, salsicha, ovo de codorna, cheddar e alface.",
    price: 50,
    allowAddons: true,
  },
  {
    id: "x-coracao",
    name: "X-Coração",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-coracao.jpg",
    imageAlt: "X-Coração raiz em pão liso prensado recheado com coração de frango na chapa",
    shortNote:
      "Pão, coração, presunto, muçarela, milho, ervilha, alface e tomate.",
    price: 35,
    allowAddons: true,
  },
  {
    id: "x-especial-da-casa",
    name: "X-Especial da Casa",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-especial.jpg",
    imageAlt: "X-Especial da Casa duplo em pão liso com 2 hambúrgueres, 2 ovos, bacon, calabresa, cheddar e ovo de codorna",
    shortNote:
      "Pão, 2 hambúrgueres, 2 fatias de presunto, 2 ovos, bacon, calabresa, cheddar, ovo de codorna, alface, tomate e pepino.",
    price: 50,
    featured: true,
    badge: "Especial da Casa",
    allowAddons: true,
  },
  {
    id: "x-frango",
    name: "X-Frango",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-super-frango.jpg",
    imageAlt: "X-Frango raiz em pão liso prensado com frango e batata palha do Big Food Truck",
    shortNote:
      "Pão, frango, presunto, muçarela, batata palha, milho, ervilha, alface e tomate.",
    price: 35,
    allowAddons: true,
  },
  {
    id: "x-burguer",
    name: "X-Burguer",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-egg.jpg",
    imageAlt: "X-Burguer clássico em pão liso prensado do Big Food Truck",
    shortNote: "Pão, hambúrguer, presunto e queijo.",
    price: 17,
    allowAddons: true,
  },
  {
    id: "bauru",
    name: "Bauru",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-file.jpg",
    imageAlt: "Bauru tradicional na chapa do Big Food Truck",
    shortNote: "Pão, muçarela, presunto e tomate.",
    price: 12,
    allowAddons: true,
  },
  {
    id: "hot-dog",
    name: "Hot Dog",
    category: "lanches",
    categoryLabel: "Lanches",
    image: "/images/menu-x-egg.jpg",
    imageAlt: "Hot Dog completo na chapa do Big Food Truck",
    shortNote:
      "Pão, salsicha, milho, ervilha, mostarda, ketchup, maionese e alface.",
    price: 22,
    allowAddons: true,
  },

  // PORÇÕES (6)
  {
    id: "batata-frita",
    name: "Batata Frita",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/menu-batata.jpg",
    imageAlt: "Porção de batata frita dourada e crocante em tamanhos P, M e G",
    shortNote: "Porção sequinha e crocante nos tamanhos P, M ou G.",
    sizes: ["P", "M", "G"],
    sizePrices: { P: 20, M: 30, G: 40 },
  },
  {
    id: "batata-frita-especial",
    name: "Batata Frita c/ Cheddar, Bacon e Queijo",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/menu-batata-cheddar.jpg",
    imageAlt: "Porção de batata frita crocante coberta com cheddar cremoso, bacon crocante e queijo derretido",
    shortNote:
      "Coberta com cheddar, bacon crocante e queijo. Tamanhos P, M ou G.",
    sizes: ["P", "M", "G"],
    sizePrices: { P: 40, M: 50, G: 60 },
    featured: true,
    badge: "Mais Pedida",
  },
  {
    id: "porcao-mista-gg",
    name: "Porção Mista GG",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/porcao-mista-real.jpg",
    imageAlt:
      "Porção Mista GG real do Big Food Truck com batata, calabresa, frango, bife, cebola à milanesa, pão de alho, pepino e ovos de codorna",
    shortNote:
      "Batatinha frita, calabresa, frango, bife, cebola à milanesa, pão de alho, pepino e ovos de codorna. Ideal para compartilhar.",
    featured: true,
    badge: "Para Compartilhar",
  },
  {
    id: "petisco-misto-gg",
    name: "Petisco Misto GG",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/petisco-misto-real.jpg",
    imageAlt:
      "Petisco Misto GG do Big Food Truck com batata com cheddar, ovos de codorna, pepino agridoce, bife, frango e calabresa",
    shortNote:
      "Batatinha frita com cheddar, ovos de codorna, pepino agridoce, bife, frango e calabresa.",
    featured: true,
    badge: "Tamanho GG",
  },
  {
    id: "file-de-tilapia",
    name: "Filé de Tilápia",
    category: "porcoes",
    categoryLabel: "Porções",
    image: "/images/menu-tilapia.jpg",
    imageAlt:
      "Porção de filé de tilápia empanado dourado com limão do Big Food Truck",
    shortNote:
      "Porção servida em opção P, M ou Combo 300g. Valor sob consulta.",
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
      "Porção servida em opção P, M ou Combo 300g. Valor sob consulta.",
    sizes: ["P", "M", "Combo 300g"],
  },

  // BEBIDAS (3)
  {
    id: "chopp",
    name: "Chopp",
    category: "bebidas",
    categoryLabel: "Bebidas",
    image: "/images/menu-bebidas.jpg",
    imageAlt: "Copo alto gelado de chopp dourado com colarinho cremoso",
    shortNote:
      "Servido apenas no local, na hora. Não disponível para retirada nem delivery.",
    badge: "Apenas no local",
    onSiteOnly: true,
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
    image: "/images/menu-refrigerantes.jpg",
    imageAlt: "Bebidas geladas disponíveis no Big Food Truck em Pinheiro Preto",
    shortNote:
      "Água, bebidas da geladeira e outras opções disponíveis no dia — consulte pelo WhatsApp.",
  },
];

export function resolveUnitPrice(
  item: MenuItem,
  size?: PortionSize
): number | undefined {
  if (size && item.sizePrices?.[size] !== undefined) {
    return item.sizePrices[size];
  }
  if (typeof item.price === "number" && Number.isFinite(item.price)) {
    return item.price;
  }
  return undefined;
}

export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatPriceLabel(item: MenuItem, size?: PortionSize): string {
  const resolved = resolveUnitPrice(item, size);
  if (resolved !== undefined) {
    return formatCurrencyBRL(resolved);
  }
  return "Valor sob consulta no WhatsApp";
}

export interface OrderSummaryItem {
  name: string;
  size?: PortionSize;
  quantity: number;
  unitPrice?: number;
  addons?: AddonOption[];
}

export interface WhatsAppOrderPayload {
  items: OrderSummaryItem[];
  modality: OrderModality;
  paymentMethod: PaymentMethod;
  changeFor?: string;
  customerName?: string;
  notes?: string;
  deliveryAddress?: string;
}

export function calculateOrderTotals(items: OrderSummaryItem[]): {
  knownSubtotal: number;
  consultItemCount: number;
} {
  let knownSubtotal = 0;
  let consultItemCount = 0;

  for (const item of items) {
    let lineHasConsult = false;

    if (typeof item.unitPrice === "number") {
      knownSubtotal += item.unitPrice * item.quantity;
    } else {
      lineHasConsult = true;
    }

    if (item.addons && item.addons.length > 0) {
      for (const addon of item.addons) {
        if (typeof addon.price === "number") {
          knownSubtotal += addon.price * item.quantity;
        } else {
          lineHasConsult = true;
        }
      }
    }

    if (lineHasConsult) {
      consultItemCount += item.quantity;
    }
  }

  return { knownSubtotal, consultItemCount };
}

export function buildWhatsAppOrderMessage(
  payload: WhatsAppOrderPayload
): string {
  const { knownSubtotal, consultItemCount } = calculateOrderTotals(
    payload.items
  );

  const lines: string[] = [
    `*NOVO PEDIDO — ${BUSINESS.name.toUpperCase()}*`,
    "--------------------------------",
  ];

  if (payload.customerName?.trim()) {
    lines.push(`*Cliente:* ${payload.customerName.trim()}`);
  }

  lines.push(`*Modalidade:* ${payload.modality}`);

  if (payload.modality === "Delivery" && payload.deliveryAddress?.trim()) {
    lines.push(`*Endereço:* ${payload.deliveryAddress.trim()}`);
  }

  const paymentLine =
    payload.paymentMethod === "Dinheiro" && payload.changeFor?.trim()
      ? `Dinheiro (troco para ${payload.changeFor.trim()})`
      : payload.paymentMethod;
  lines.push(`*Pagamento:* ${paymentLine}`);
  lines.push("--------------------------------");
  lines.push("*ITENS DO PEDIDO:*");

  payload.items.forEach((item, index) => {
    const sizePart = item.size ? ` (${item.size})` : "";
    const unitPart =
      typeof item.unitPrice === "number"
        ? ` — ${formatCurrencyBRL(item.unitPrice)} cada`
        : " — Sob consulta";

    lines.push(
      `${index + 1}. *${item.quantity}x ${item.name}${sizePart}*${unitPart}`
    );

    if (item.addons && item.addons.length > 0) {
      const addonList = item.addons
        .map((a) =>
          typeof a.price === "number"
            ? `${a.name} (+${formatCurrencyBRL(a.price)})`
            : `${a.name} (sob consulta)`
        )
        .join(", ");
      lines.push(`   + Adicionais: ${addonList}`);
    }

    const addonsKnownSum = (item.addons ?? []).reduce(
      (sum, a) => sum + (typeof a.price === "number" ? a.price : 0),
      0
    );
    if (typeof item.unitPrice === "number") {
      const lineTotal = (item.unitPrice + addonsKnownSum) * item.quantity;
      lines.push(`   Subtotal: ${formatCurrencyBRL(lineTotal)}`);
    }
  });

  lines.push("--------------------------------");

  if (knownSubtotal > 0) {
    lines.push(`*Subtotal tabelado:* ${formatCurrencyBRL(knownSubtotal)}`);
  }

  if (consultItemCount > 0) {
    lines.push(
      `*Itens/adicionais sob consulta:* ${consultItemCount} (confirmar valor)`
    );
  }

  if (payload.notes?.trim()) {
    lines.push(`*Observações:* ${payload.notes.trim()}`);
  }

  lines.push("");
  lines.push("Aguardo a confirmação do pedido e do total!");

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(payload: WhatsAppOrderPayload): string {
  const message = buildWhatsAppOrderMessage(payload);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
