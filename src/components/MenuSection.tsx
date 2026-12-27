"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Minus,
  Plus,
  Refrigerator,
  Sandwich,
  Search,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import {
  LANCHE_ADDONS,
  MENU_ITEMS,
  MENU_TABS,
  formatCurrencyBRL,
  formatPriceLabel,
  type AddonOption,
  type MenuCategory,
  type MenuItem,
  type PortionSize,
} from "@/data/menu";
import { useOrder } from "@/context/OrderContext";

export function MenuSection() {
  const {
    items: cartItems,
    totalCount,
    knownSubtotal,
    addItem,
    updateQuantity,
    openDrawer,
    getItemTotalQty,
    getSimpleCartKey,
  } = useOrder();

  const [activeTab, setActiveTab] = useState<"todos" | MenuCategory>("todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSizes, setSelectedSizes] = useState<
    Record<string, PortionSize>
  >({});
  const [openAddonsId, setOpenAddonsId] = useState<string | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<
    Record<string, AddonOption[]>
  >({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const featuredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.featured),
    []
  );

  const categoryCounts = useMemo(() => {
    return {
      todos: MENU_ITEMS.length,
      lanches: MENU_ITEMS.filter((i) => i.category === "lanches").length,
      porcoes: MENU_ITEMS.filter((i) => i.category === "porcoes").length,
      bebidas: MENU_ITEMS.filter((i) => i.category === "bebidas").length,
    };
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesTab = activeTab === "todos" || item.category === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortNote.toLowerCase().includes(q)
      );
    });
  }, [activeTab, searchQuery]);

  const getSizeForItem = (item: MenuItem): PortionSize | undefined => {
    if (!item.sizes || item.sizes.length === 0) return undefined;
    return selectedSizes[item.id] ?? item.sizes[0];
  };

  const toggleAddon = (itemId: string, addon: AddonOption) => {
    setSelectedAddons((prev) => {
      const current = prev[itemId] ?? [];
      const exists = current.some((a) => a.id === addon.id);
      const next = exists
        ? current.filter((a) => a.id !== addon.id)
        : [...current, addon];
      return { ...prev, [itemId]: next };
    });
  };

  const handleAdd = (item: MenuItem, customAddons?: AddonOption[]) => {
    const size = getSizeForItem(item);
    const addonsToUse = customAddons ?? selectedAddons[item.id] ?? [];
    addItem(item, size, addonsToUse);
    if (addonsToUse.length > 0) {
      setSelectedAddons((prev) => ({ ...prev, [item.id]: [] }));
      setOpenAddonsId(null);
    }
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="cardapio"
      className="relative bg-[#F7F3EA] py-16 text-[#0D0C0B] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal-section flex flex-col justify-between gap-6 border-b border-[#0D0C0B]/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-3">
              <span className="font-serif text-sm font-bold tracking-[0.2em] text-[#B87A14] tabular-nums">
                01
              </span>
              <span className="h-[1px] w-8 bg-[#0D0C0B]/25" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D0C0B]/65">
                Cardápio Oficial
              </span>
            </div>

            <h2 className="font-serif text-4xl font-bold uppercase leading-[1.02] tracking-tight text-[#0D0C0B] sm:text-5xl">
              Monte seu pedido direto na chapa
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0D0C0B]/75 sm:text-base">
              Escolha seus lanches, adicione extras se quiser, selecione o
              tamanho das porções e finalize no WhatsApp com resumo organizado.
            </p>
          </div>

          <a
            href={BUSINESS.whatsappCatalogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border border-[#0D0C0B]/20 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0D0C0B] transition-colors hover:border-[#0D0C0B] hover:bg-[#0D0C0B] hover:text-[#F2B035]"
          >
            <span>Catálogo no WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
          </a>
        </div>

        {/* Destaques da Chapa (Visible on "Todos" without search) */}
        {activeTab === "todos" && !searchQuery.trim() && (
          <div className="mt-10">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#B87A14]" aria-hidden="true" />
              <h3 className="font-serif text-xl font-bold uppercase tracking-wide text-[#0D0C0B]">
                Destaques da Chapa
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredItems.slice(0, 4).map((item) => {
                const qty = getItemTotalQty(item.id);
                const priceLabel = formatPriceLabel(item, item.sizes?.[0]);
                const isAdded = justAddedId === item.id;

                return (
                  <article
                    key={`featured-${item.id}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#0D0C0B]/10 bg-white shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#181614]">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.imageAlt ?? item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      {item.badge && (
                        <span className="absolute top-3 left-3 rounded-full bg-[#0D0C0B]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2B035] backdrop-blur-sm">
                          {item.badge}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleAdd(item, [])}
                        aria-label={`Adicionar ${item.name} ao pedido`}
                        className={`absolute right-3 bottom-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider shadow-md transition-colors cursor-pointer ${
                          isAdded
                            ? "bg-[#0D0C0B] text-[#F2B035]"
                            : "bg-[#F2B035] text-[#0D0C0B] hover:bg-[#D9961E]"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                            <span>No Pedido</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                            <span>Add{qty > 0 ? ` (${qty})` : ""}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-lg font-bold uppercase leading-snug text-[#0D0C0B]">
                            {item.name}
                          </h4>
                          <span className="shrink-0 font-serif text-base font-bold text-[#B87A14] tabular-nums">
                            {item.sizes && item.sizePrices
                              ? `${priceLabel}+`
                              : item.price
                                ? priceLabel
                                : "Sob consulta"}
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#0D0C0B]/70">
                          {item.shortNote}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter Bar: Tabs + Search + Order Summary Trigger */}
        <div className="mt-10 flex flex-col gap-4 border-y border-[#0D0C0B]/10 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            className="flex flex-wrap gap-2"
          >
            {MENU_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = categoryCounts[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[42px] rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0D0C0B] text-[#F2B035]"
                      : "border border-[#0D0C0B]/15 bg-white text-[#0D0C0B]/80 hover:border-[#0D0C0B]/40"
                  }`}
                >
                  {tab.label}{" "}
                  <span className="ml-1 opacity-65 tabular-nums">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0D0C0B]/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar lanche ou porção..."
                aria-label="Buscar lanche ou porção"
                className="min-h-[42px] w-full rounded-full border border-[#0D0C0B]/15 bg-white pr-4 pl-10 text-xs font-medium text-[#0D0C0B] placeholder:text-[#0D0C0B]/45 focus:border-[#0D0C0B] focus:outline-none"
              />
            </div>

            {totalCount > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#F2B035] px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                <span className="tabular-nums">
                  Ver Pedido ({totalCount})
                  {knownSubtotal > 0
                    ? ` • ${formatCurrencyBRL(knownSubtotal)}`
                    : ""}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Full PDV Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#0D0C0B]/10 bg-white p-8 text-center">
            <p className="font-serif text-2xl font-bold uppercase text-[#0D0C0B]">
              Nenhum item encontrado para &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveTab("todos");
              }}
              className="mt-4 inline-flex min-h-[42px] items-center rounded-full bg-[#0D0C0B] px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#F2B035] cursor-pointer"
            >
              Ver todo o cardápio
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const currentSize = getSizeForItem(item);
              const priceLabel = formatPriceLabel(item, currentSize);
              const isJustAdded = justAddedId === item.id;
              const simpleKey = getSimpleCartKey(item, currentSize);
              const simpleCartEntry = cartItems.find(
                (entry) => entry.cartKey === simpleKey
              );
              const totalItemQty = getItemTotalQty(item.id);
              const itemAddons = selectedAddons[item.id] ?? [];
              const addonsOpen = openAddonsId === item.id;

              return (
                <article
                  key={item.id}
                  className="reveal-card flex flex-col justify-between rounded-xl border border-[#0D0C0B]/10 bg-white p-5 transition-colors hover:border-[#0D0C0B]/25"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      {item.image ? (
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#181614]">
                          <Image
                            src={item.image}
                            alt={item.imageAlt ?? item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className="flex h-20 w-20 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-[#F2B035]/30 bg-gradient-to-br from-[#1C1917] to-[#0D0C0B] px-1 text-center text-[#F2B035]"
                          aria-hidden="true"
                        >
                          {item.visualKind === "fridge" ? (
                            <>
                              <Refrigerator className="h-7 w-7 stroke-[1.75]" />
                              <span className="text-[9px] font-bold uppercase tracking-wider text-[#F7F3EA]/80">
                                Geladeira
                              </span>
                            </>
                          ) : item.visualKind === "bauru" ? (
                            <>
                              <Sandwich className="h-7 w-7 stroke-[1.75]" />
                              <span className="text-[9px] font-bold uppercase tracking-wider text-[#F7F3EA]/80">
                                Na Chapa
                              </span>
                            </>
                          ) : (
                            <>
                              <UtensilsCrossed className="h-7 w-7 stroke-[1.75]" />
                              <span className="text-[9px] font-bold uppercase tracking-wider text-[#F7F3EA]/80">
                                Hot Dog
                              </span>
                            </>
                          )}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B87A14]">
                            {item.categoryLabel}
                          </span>
                          {totalItemQty > 0 && (
                            <span className="rounded bg-[#0D0C0B] px-2 py-0.5 text-[10px] font-bold text-[#F2B035] tabular-nums">
                              {totalItemQty} no pedido
                            </span>
                          )}
                        </div>

                        <h3 className="mt-0.5 font-serif text-2xl font-bold uppercase leading-tight text-[#0D0C0B]">
                          {item.name}
                        </h3>

                        <p className="mt-1 font-serif text-xl font-bold text-[#0D0C0B] tabular-nums">
                          {priceLabel}
                        </p>
                        {item.onSiteOnly && (
                          <p className="mt-1.5 inline-block rounded bg-[#0D0C0B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2B035]">
                            Apenas no local
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="mt-3.5 text-xs leading-relaxed text-[#0D0C0B]/75 sm:text-sm">
                      {item.description ?? item.shortNote}
                    </p>

                    {/* Portion Sizes */}
                    {item.sizes && item.sizes.length > 0 && (
                      <div className="mt-4">
                        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0D0C0B]/55">
                          Tamanho
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.sizes.map((size) => {
                            const selected = currentSize === size;
                            const sizePrice = item.sizePrices?.[size];
                            return (
                              <button
                                key={size}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({
                                    ...prev,
                                    [item.id]: size,
                                  }))
                                }
                                aria-pressed={selected}
                                className={`min-h-[36px] rounded-md border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                                  selected
                                    ? "border-[#0D0C0B] bg-[#0D0C0B] text-[#F2B035]"
                                    : "border-[#0D0C0B]/15 bg-[#F7F3EA] text-[#0D0C0B]/80 hover:border-[#0D0C0B]/40"
                                }`}
                              >
                                {size}
                                {typeof sizePrice === "number"
                                  ? ` · ${formatCurrencyBRL(sizePrice)}`
                                  : ""}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Optional Lanche Addons */}
                    {item.allowAddons && (
                      <div className="mt-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenAddonsId((curr) =>
                              curr === item.id ? null : item.id
                            )
                          }
                          aria-expanded={addonsOpen}
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B87A14] hover:text-[#0D0C0B] cursor-pointer"
                        >
                          <span>
                            Adicionais
                            {itemAddons.length > 0
                              ? ` (${itemAddons.length})`
                              : ""}
                          </span>
                          {addonsOpen ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

                        {addonsOpen && (
                          <div className="mt-2 flex flex-wrap gap-1.5 rounded-lg border border-[#0D0C0B]/10 bg-[#F7F3EA] p-2.5">
                            {LANCHE_ADDONS.map((addon) => {
                              const checked = itemAddons.some(
                                (a) => a.id === addon.id
                              );
                              return (
                                <button
                                  key={addon.id}
                                  type="button"
                                  onClick={() => toggleAddon(item.id, addon)}
                                  aria-pressed={checked}
                                  className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                                    checked
                                      ? "border-[#0D0C0B] bg-[#0D0C0B] text-[#F2B035]"
                                      : "border-[#0D0C0B]/15 bg-white text-[#0D0C0B]/80 hover:border-[#0D0C0B]/40"
                                  }`}
                                >
                                  + {addon.name}
                                  {typeof addon.price === "number"
                                    ? ` (${formatCurrencyBRL(addon.price)})`
                                    : ""}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Action Footer */}
                  <div className="mt-5 border-t border-[#0D0C0B]/10 pt-3.5">
                    {simpleCartEntry && itemAddons.length === 0 ? (
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-md border border-[#0D0C0B]/15 bg-[#F7F3EA]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(simpleCartEntry.cartKey, -1)
                            }
                            aria-label={`Remover uma unidade de ${item.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center text-[#0D0C0B] hover:bg-[#EDE6D8] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold tabular-nums">
                            {simpleCartEntry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(simpleCartEntry.cartKey, 1)
                            }
                            aria-label={`Adicionar mais uma unidade de ${item.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center text-[#0D0C0B] hover:bg-[#EDE6D8] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={openDrawer}
                          className="min-h-[40px] flex-1 rounded-md bg-[#0D0C0B] px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F2B035] transition-colors hover:bg-[#181614] cursor-pointer"
                        >
                          Ver Pedido
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                          isJustAdded
                            ? "bg-[#0D0C0B] text-[#F2B035]"
                            : "bg-[#F2B035] text-[#0D0C0B] hover:bg-[#D9961E]"
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                            <span>Adicionado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                            <span>
                              Adicionar
                              {currentSize ? ` (${currentSize})` : ""}
                            </span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
