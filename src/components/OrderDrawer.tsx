"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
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
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatCurrencyBRL,
} from "@/data/menu";
import { useOrder } from "@/context/OrderContext";

export function OrderDrawer() {
  const {
    items,
    totalCount,
    knownSubtotal,
    consultItemCount,
    isDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
    closeDrawer,
  } = useOrder();

  const [customerName, setCustomerName] = useState("");
  const [modality, setModality] = useState<OrderModality>(ORDER_MODALITIES[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    PAYMENT_METHODS[0]
  );
  const [changeFor, setChangeFor] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const isDelivery = modality === "Delivery";

  const onSiteOnlyEntries = items.filter((entry) => entry.item.onSiteOnly);
  const onSiteBlocked =
    onSiteOnlyEntries.length > 0 && modality !== "Consumir no local";

  const orderPayload = useMemo(
    () => ({
      items: items.map((entry) => ({
        name: entry.item.name,
        size: entry.size,
        quantity: entry.quantity,
        unitPrice: entry.unitPrice,
        addons: entry.addons,
      })),
      modality,
      paymentMethod,
      changeFor: paymentMethod === "Dinheiro" ? changeFor : undefined,
      customerName,
      notes,
      deliveryAddress: isDelivery ? deliveryAddress : undefined,
    }),
    [
      items,
      modality,
      paymentMethod,
      changeFor,
      customerName,
      notes,
      deliveryAddress,
      isDelivery,
    ]
  );

  const previewMessage = useMemo(() => {
    if (items.length === 0) return "";
    return buildWhatsAppOrderMessage(orderPayload);
  }, [items.length, orderPayload]);

  const whatsappUrl = useMemo(() => {
    if (items.length === 0) return BUSINESS.whatsappDirectUrl;
    return buildWhatsAppOrderUrl(orderPayload);
  }, [items.length, orderPayload]);

  const handleCopyMessage = async () => {
    if (!previewMessage) return;
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  if (!isDrawerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Seu Pedido"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0D0C0B] text-[#F7F3EA] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              className="h-5 w-5 text-[#F2B035] stroke-[1.75]"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-serif text-2xl font-bold uppercase leading-none text-[#F7F3EA]">
                Seu Pedido
              </h2>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#F7F3EA]/60 tabular-nums">
                {totalCount}{" "}
                {totalCount === 1 ? "item selecionado" : "itens selecionados"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Fechar resumo do pedido"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 text-[#F7F3EA] transition-colors hover:border-[#F2B035] hover:text-[#F2B035] cursor-pointer"
          >
            <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-[#141311] p-6 text-center">
              <p className="font-serif text-2xl font-bold uppercase text-[#F7F3EA]">
                Seu pedido está vazio
              </p>
              <p className="mt-2 text-sm text-[#F7F3EA]/70">
                Adicione lanches, porções ou bebidas do cardápio para montar o
                resumo organizado do WhatsApp.
              </p>
              <a
                href="#cardapio"
                onClick={closeDrawer}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F2B035] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E]"
              >
                <span>Ir para o Cardápio</span>
                <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EA]/60">
                    Itens escolhidos
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7F3EA]/55 underline-offset-4 hover:text-[#F2B035] hover:underline cursor-pointer"
                  >
                    Limpar lista
                  </button>
                </div>

                {items.map((entry) => {
                  const addonsSum = entry.addons.reduce(
                    (s, a) => s + (typeof a.price === "number" ? a.price : 0),
                    0
                  );
                  const lineSubtotal =
                    typeof entry.unitPrice === "number"
                      ? (entry.unitPrice + addonsSum) * entry.quantity
                      : undefined;

                  return (
                    <div
                      key={entry.cartKey}
                      className="rounded-lg border border-white/10 bg-[#141311] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#F7F3EA]">
                            {entry.item.name}
                            {entry.size ? ` (${entry.size})` : ""}
                          </p>
                          <p className="mt-0.5 text-xs text-[#F2B035] tabular-nums">
                            {typeof entry.unitPrice === "number"
                              ? `${formatCurrencyBRL(entry.unitPrice)} cada`
                              : "Valor sob consulta no WhatsApp"}
                            {typeof lineSubtotal === "number"
                              ? ` • Subtotal: ${formatCurrencyBRL(lineSubtotal)}`
                              : ""}
                          </p>
                          {entry.addons.length > 0 && (
                            <p className="mt-1 text-[11px] text-[#F7F3EA]/65">
                              + Adicionais:{" "}
                              {entry.addons
                                .map((a) =>
                                  typeof a.price === "number"
                                    ? `${a.name} (+${formatCurrencyBRL(a.price)})`
                                    : a.name
                                )
                                .join(", ")}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.cartKey, -1)}
                            aria-label={`Diminuir quantidade de ${entry.item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-white/[0.04] text-[#F7F3EA] hover:border-[#F2B035] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.cartKey, 1)}
                            aria-label={`Aumentar quantidade de ${entry.item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-white/[0.04] text-[#F7F3EA] hover:border-[#F2B035] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(entry.cartKey)}
                            aria-label={`Remover ${entry.item.name}`}
                            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded border border-white/10 text-[#F7F3EA]/55 hover:border-red-400/50 hover:text-red-300 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Customer Name */}
              <div>
                <label
                  htmlFor="customer-name"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EA]/60"
                >
                  Seu nome
                </label>
                <input
                  id="customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Como devemos chamar você?"
                  className="w-full rounded-md border border-white/15 bg-[#141311] px-3.5 py-2.5 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/40 focus:border-[#F2B035] focus:outline-none"
                />
              </div>

              {/* Modality */}
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EA]/60">
                  Modalidade de Atendimento
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {ORDER_MODALITIES.map((opt) => {
                    const active = modality === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setModality(opt)}
                        aria-pressed={active}
                        className={`min-h-[42px] rounded-md border px-2.5 py-2 text-center text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "border-[#F2B035] bg-[#F2B035]/15 text-[#F2B035]"
                            : "border-white/15 bg-[#141311] text-[#F7F3EA]/80 hover:border-white/30"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Aviso: itens servidos apenas no local */}
              {onSiteBlocked && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#F2B035]/50 bg-[#F2B035]/10 p-3.5"
                >
                  <p className="text-sm font-bold text-[#F2B035]">
                    Chopp é servido apenas no local, na hora.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F7F3EA]/80">
                    Não fazemos retirada nem delivery de chopp. Escolha “Consumir no
                    local” ou remova o chopp do pedido para enviar.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setModality("Consumir no local")}
                      className="min-h-[38px] rounded-md bg-[#F2B035] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0D0C0B] hover:bg-[#D9961E] cursor-pointer"
                    >
                      Consumir no local
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSiteOnlyEntries.forEach((e) => removeItem(e.cartKey))
                      }
                      className="min-h-[38px] rounded-md border border-white/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F7F3EA] hover:border-[#F2B035] cursor-pointer"
                    >
                      Remover chopp
                    </button>
                  </div>
                </div>
              )}

              {/* Delivery Address */}
              {isDelivery && (
                <div>
                  <label
                    htmlFor="delivery-address"
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EA]/60"
                  >
                    Endereço completo e referência
                  </label>
                  <input
                    id="delivery-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Rua, número, bairro e ponto de referência"
                    className="w-full rounded-md border border-white/15 bg-[#141311] px-3.5 py-2.5 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/40 focus:border-[#F2B035] focus:outline-none"
                  />
                </div>
              )}

              {/* Payment Method (Pix, Dinheiro) */}
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EA]/60">
                  Forma de Pagamento
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        aria-pressed={active}
                        className={`min-h-[42px] rounded-md border px-2.5 py-2 text-center text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "border-[#F2B035] bg-[#F2B035]/15 text-[#F2B035]"
                            : "border-white/15 bg-[#141311] text-[#F7F3EA]/80 hover:border-white/30"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === "Dinheiro" && (
                  <div className="mt-2.5">
                    <label
                      htmlFor="change-for"
                      className="mb-1 block text-[11px] font-semibold text-[#F7F3EA]/65"
                    >
                      Precisa de troco para quanto? (opcional)
                    </label>
                    <input
                      id="change-for"
                      type="text"
                      value={changeFor}
                      onChange={(e) => setChangeFor(e.target.value)}
                      placeholder="Ex.: R$ 50 ou R$ 100"
                      className="w-full rounded-md border border-white/15 bg-[#141311] px-3.5 py-2 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/40 focus:border-[#F2B035] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="order-notes"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EA]/60"
                >
                  Observações
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex.: tirar cebola, sabor do refrigerante..."
                  className="w-full rounded-md border border-white/15 bg-[#141311] px-3.5 py-2 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/40 focus:border-[#F2B035] focus:outline-none"
                />
              </div>

              {/* Organized WhatsApp Message Preview */}
              <div className="rounded-lg border border-white/10 bg-[#141311]">
                <button
                  type="button"
                  onClick={() => setShowPreview((v) => !v)}
                  aria-expanded={showPreview}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[11px] font-bold uppercase tracking-[0.14em] text-[#F7F3EA]/80 hover:text-[#F2B035] cursor-pointer"
                >
                  <span>Prévia da mensagem do WhatsApp</span>
                  {showPreview ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                {showPreview && (
                  <div className="border-t border-white/10 px-3.5 py-3">
                    <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F7F3EA]/80">
                      {previewMessage}
                    </pre>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded border border-white/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F2B035] hover:border-[#F2B035] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Resumo copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copiar resumo</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="border-t border-white/10 bg-[#141311] px-5 py-4 space-y-3">
          {items.length > 0 && (
            <div className="space-y-1 border-b border-white/10 pb-3">
              {knownSubtotal > 0 && (
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F3EA]/70">
                    Subtotal tabelado
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#F2B035] tabular-nums">
                    {formatCurrencyBRL(knownSubtotal)}
                  </span>
                </div>
              )}
              {consultItemCount > 0 && (
                <p className="text-[11px] text-[#F7F3EA]/65">
                  + {consultItemCount}{" "}
                  {consultItemCount === 1
                    ? "item/adicional sob consulta"
                    : "itens/adicionais sob consulta"}{" "}
                  (confirmado no WhatsApp)
                </p>
              )}
            </div>
          )}

          <a
            href={onSiteBlocked ? undefined : whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={onSiteBlocked}
            onClick={(e) => {
              if (onSiteBlocked) e.preventDefault();
            }}
            className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#F2B035] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E] ${
              onSiteBlocked ? "pointer-events-none opacity-40" : ""
            }`}
          >
            <span>
              {items.length > 0
                ? "Enviar Pedido no WhatsApp"
                : "Falar no WhatsApp"}
            </span>
            <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
          </a>

          <a
            href={BUSINESS.whatsappCatalogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F7F3EA]/80 transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
          >
            <span>Catálogo Oficial</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
          </a>
        </div>
      </aside>
    </div>
  );
}
