"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, ExternalLink, Plus, ShoppingBag } from "lucide-react";
import { BUSINESS } from "@/data/business";
import {
  MENU_ITEMS,
  MENU_TABS,
  formatPriceLabel,
  type MenuCategory,
  type MenuItem,
  type PortionSize,
} from "@/data/menu";
import { useOrder } from "@/context/OrderContext";

export function MenuSection() {
  const { items: cartItems, totalCount, addItem, openDrawer } = useOrder();
  const [activeTab, setActiveTab] = useState<"todos" | MenuCategory>("todos");
  const [selectedSizes, setSelectedSizes] = useState<
    Record<string, PortionSize>
  >({});
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeTab === "todos") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const getSizeForItem = (item: MenuItem): PortionSize | undefined => {
    if (!item.sizes || item.sizes.length === 0) return undefined;
    return selectedSizes[item.id] ?? item.sizes[0];
  };

  const handleAdd = (item: MenuItem) => {
    const size = getSizeForItem(item);
    const key = size ? `${item.id}::${size}` : item.id;
    addItem(item, size);
    setJustAddedKey(key);
    window.setTimeout(() => {
      setJustAddedKey((curr) => (curr === key ? null : curr));
    }, 1400);
  };

  const getItemQuantityInCart = (item: MenuItem, size?: PortionSize) => {
    const key = size ? `${item.id}::${size}` : item.id;
    return cartItems.find((entry) => entry.cartKey === key)?.quantity ?? 0;
  };

  return (
    <section
      id="cardapio"
      className="relative bg-[#F7F4EE] py-20 text-[#111111] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="reveal-section flex flex-col justify-between gap-6 border-b border-[#111111]/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B87A14] tabular-nums">
                01
              </span>
              <span className="h-[1px] w-8 bg-[#111111]/25" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]/65">
                Cardápio Interativo
              </span>
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-[1.1] text-[#111111] sm:text-4xl lg:text-5xl">
              Monte seu pedido e envie direto no WhatsApp.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111111]/75 sm:text-base">
              Selecione os itens abaixo, escolha o tamanho das porções e finalize
              no resumo do pedido para confirmar disponibilidade e valores direto
              com a equipe.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS.whatsappCatalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#111111]/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F4EE]"
            >
              <span>Abrir Catálogo Oficial do WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs + Quick Order Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            className="flex flex-wrap gap-2"
          >
            {MENU_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#111111] text-[#F2B035]"
                      : "border border-[#111111]/15 bg-[#EDE8DE]/70 text-[#111111]/80 hover:border-[#111111]/35 hover:text-[#111111]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {totalCount > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md bg-[#F2B035] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#D9961E] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              <span className="tabular-nums">
                Ver Seu Pedido ({totalCount})
              </span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Menu Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const currentSize = getSizeForItem(item);
            const currentKey = currentSize
              ? `${item.id}::${currentSize}`
              : item.id;
            const isJustAdded = justAddedKey === currentKey;
            const qtyInCart = getItemQuantityInCart(item, currentSize);
            const priceLabel = formatPriceLabel(item, currentSize);

            return (
              <article
                key={item.id}
                className="reveal-card group flex flex-col justify-between overflow-hidden rounded-md border border-[#111111]/10 bg-white shadow-xs transition-colors hover:border-[#111111]/25"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1917]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-[#111111]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2B035] backdrop-blur-sm">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-2xl font-semibold leading-tight text-[#111111]">
                        {item.name}
                      </h3>
                      {qtyInCart > 0 && (
                        <span className="shrink-0 rounded bg-[#111111] px-2 py-0.5 text-[11px] font-semibold text-[#F2B035] tabular-nums">
                          {qtyInCart} no pedido
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#111111]/70">
                      {item.description ?? item.shortNote}
                    </p>

                    {item.sizes && item.sizes.length > 0 && (
                      <div className="mt-4">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]/60">
                          Escolha o tamanho
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.sizes.map((size) => {
                            const selected = currentSize === size;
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
                                className={`min-h-[38px] rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                  selected
                                    ? "border-[#111111] bg-[#111111] text-[#F2B035]"
                                    : "border-[#111111]/20 bg-[#F7F4EE] text-[#111111]/80 hover:border-[#111111]/45"
                                }`}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-[#111111]/10 bg-[#FAF8F4] px-5 py-4">
                  <p className="mb-3 text-xs font-medium text-[#111111]/65">
                    {priceLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      isJustAdded
                        ? "bg-[#111111] text-[#F2B035]"
                        : "bg-[#F2B035] text-[#111111] hover:bg-[#D9961E]"
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                        <span>Adicionado ao pedido</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                        <span>
                          Adicionar{currentSize ? ` (${currentSize})` : ""} ao
                          pedido
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
