"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  BUSINESS,
  ORDER_MODALITIES,
  PAYMENT_METHODS,
  type OrderModality,
  type PaymentMethod,
} from "@/data/business";
import { buildWhatsAppOrderUrl, formatPriceLabel } from "@/data/menu";
import { useOrder } from "@/context/OrderContext";

export function OrderDrawer() {
  const {
    items,
    totalCount,
    isDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
    closeDrawer,
  } = useOrder();

  const [modality, setModality] = useState<OrderModality>(ORDER_MODALITIES[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    PAYMENT_METHODS[0]
  );
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const isDelivery =
    modality === "Delivery" || modality === "Delivery sem contato";

  const whatsappUrl = useMemo(() => {
    if (items.length === 0) return BUSINESS.whatsappDirectUrl;
    return buildWhatsAppOrderUrl({
      items: items.map((entry) => ({
        name: entry.item.name,
        size: entry.size,
        quantity: entry.quantity,
      })),
      modality,
      paymentMethod,
      notes,
      deliveryAddress: isDelivery ? deliveryAddress : undefined,
    });
  }, [items, modality, paymentMethod, notes, deliveryAddress, isDelivery]);

  if (!isDrawerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Seu Pedido"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#111111] text-[#F7F4EE] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              className="h-5 w-5 text-[#F2B035] stroke-[1.75]"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-serif text-2xl font-semibold leading-none text-[#F7F4EE]">
                Seu Pedido
              </h2>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#F7F4EE]/60 tabular-nums">
                {totalCount} {totalCount === 1 ? "item" : "itens"} selecionados
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Fechar resumo do pedido"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 text-[#F7F4EE] transition-colors hover:border-[#F2B035] hover:text-[#F2B035] cursor-pointer"
          >
            <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="rounded-md border border-white/10 bg-[#1A1917] p-6 text-center">
              <p className="font-serif text-2xl text-[#F7F4EE]">
                Seu pedido ainda está vazio.
              </p>
              <p className="mt-2 text-sm text-[#F7F4EE]/70">
                Adicione lanches, pastel, porções ou bebidas do cardápio para
                montar o resumo do WhatsApp.
              </p>
              <a
                href="#cardapio"
                onClick={closeDrawer}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F2B035] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#D9961E]"
              >
                <span>Ir para o Cardápio</span>
                <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F4EE]/60">
                    Itens escolhidos
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7F4EE]/55 underline-offset-4 hover:text-[#F2B035] hover:underline cursor-pointer"
                  >
                    Limpar lista
                  </button>
                </div>

                {items.map((entry) => (
                  <div
                    key={entry.cartKey}
                    className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-[#1A1917] p-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#F7F4EE]">
                        {entry.item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#F2B035]">
                        {entry.size ? `Tamanho: ${entry.size} • ` : ""}
                        {formatPriceLabel(entry.item, entry.size)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(entry.cartKey, -1)}
                        aria-label={`Diminuir quantidade de ${entry.item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/15 bg-white/[0.04] text-[#F7F4EE] hover:border-[#F2B035] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center text-sm font-semibold tabular-nums">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(entry.cartKey, 1)}
                        aria-label={`Aumentar quantidade de ${entry.item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/15 bg-white/[0.04] text-[#F7F4EE] hover:border-[#F2B035] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(entry.cartKey)}
                        aria-label={`Remover ${entry.item.name}`}
                        className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded border border-white/10 text-[#F7F4EE]/55 hover:border-red-400/50 hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modality */}
              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F4EE]/60">
                  Modalidade de Atendimento
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {ORDER_MODALITIES.map((opt) => {
                    const active = modality === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setModality(opt)}
                        aria-pressed={active}
                        className={`min-h-[42px] rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[#F2B035] bg-[#F2B035]/15 text-[#F2B035]"
                            : "border-white/15 bg-[#1A1917] text-[#F7F4EE]/80 hover:border-white/30"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Delivery Address */}
              {isDelivery && (
                <div>
                  <label
                    htmlFor="delivery-address"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F4EE]/60"
                  >
                    Endereço e ponto de referência (para delivery)
                  </label>
                  <input
                    id="delivery-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Rua, número e referência em Pinheiro Preto"
                    className="w-full rounded-md border border-white/15 bg-[#1A1917] px-3.5 py-2.5 text-sm text-[#F7F4EE] placeholder:text-[#F7F4EE]/40 focus:border-[#F2B035] focus:outline-none"
                  />
                </div>
              )}

              {/* Payment Method */}
              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F4EE]/60">
                  Forma de Pagamento
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {PAYMENT_METHODS.map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        aria-pressed={active}
                        className={`min-h-[42px] rounded-md border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[#F2B035] bg-[#F2B035]/15 text-[#F2B035]"
                            : "border-white/15 bg-[#1A1917] text-[#F7F4EE]/80 hover:border-white/30"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="order-notes"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F4EE]/60"
                >
                  Observações (sabores e detalhes)
                </label>
                <textarea
                  id="order-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex.: sabor do pastel, sabor do refrigerante ou detalhes do lanche..."
                  className="w-full rounded-md border border-white/15 bg-[#1A1917] px-3.5 py-2.5 text-sm text-[#F7F4EE] placeholder:text-[#F7F4EE]/40 focus:border-[#F2B035] focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="border-t border-white/10 bg-[#1A1917] px-5 py-4 space-y-2.5">
          <p className="text-[11px] leading-relaxed text-[#F7F4EE]/65">
            Valores e disponibilidade são confirmados diretamente pela equipe no
            WhatsApp {BUSINESS.phoneDisplay}.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#F2B035] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#D9961E]"
          >
            <span>
              {items.length > 0
                ? "Enviar pedido no WhatsApp"
                : "Falar no WhatsApp"}
            </span>
            <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
          </a>

          <a
            href={BUSINESS.whatsappCatalogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F7F4EE]/85 transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
          >
            <span>Abrir Catálogo Oficial</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
          </a>
        </div>
      </aside>
    </div>
  );
}
