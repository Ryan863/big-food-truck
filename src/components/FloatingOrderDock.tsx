"use client";

import { ArrowRight, MessageCircle, ShoppingBag } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { formatCurrencyBRL } from "@/data/menu";
import { useOrder } from "@/context/OrderContext";

export function FloatingOrderDock() {
  const { totalCount, knownSubtotal, openDrawer } = useOrder();

  if (totalCount > 0) {
    return (
      <aside
        aria-label="Resumo rápido do pedido"
        className="fixed right-4 bottom-4 left-4 z-40 sm:left-auto sm:right-6 sm:bottom-6"
      >
        <button
          type="button"
          onClick={openDrawer}
          className="flex min-h-[50px] w-full items-center justify-between gap-4 rounded-full border border-[#F2B035] bg-[#0D0C0B]/95 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F7F3EA] shadow-2xl backdrop-blur-md transition-transform hover:scale-[1.02] active:scale-95 sm:w-auto cursor-pointer"
        >
          <span className="inline-flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F2B035] text-[11px] font-bold text-[#0D0C0B] tabular-nums">
              {totalCount}
            </span>
            <span>Ver Pedido</span>
          </span>

          <span className="inline-flex items-center gap-2 text-[#F2B035] tabular-nums">
            {knownSubtotal > 0 ? formatCurrencyBRL(knownSubtotal) : "Finalizar"}
            <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
          </span>
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Atendimento rápido no WhatsApp"
      className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
    >
      <a
        href={BUSINESS.whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp do Big Food Truck"
        className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0D0C0B]/92 text-[#F2B035] shadow-xl backdrop-blur-md transition-colors hover:border-[#F2B035] hover:bg-[#F2B035] hover:text-[#0D0C0B] sm:w-auto sm:gap-2 sm:px-4"
      >
        <ShoppingBag className="hidden" aria-hidden="true" />
        <MessageCircle className="h-5 w-5 stroke-[2]" aria-hidden="true" />
        <span className="hidden text-xs font-bold uppercase tracking-[0.14em] sm:inline">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}
