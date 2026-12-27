"use client";

import { MessageCircle, ShoppingBag } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { useOrder } from "@/context/OrderContext";

export function FloatingOrderDock() {
  const { totalCount, openDrawer } = useOrder();

  return (
    <aside
      aria-label="Acesso rápido ao pedido e WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
    >
      {totalCount > 0 && (
        <button
          type="button"
          onClick={openDrawer}
          aria-label={`Abrir seu pedido com ${totalCount} ${totalCount === 1 ? "item" : "itens"}`}
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#F2B035] bg-[#111111]/95 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2B035] shadow-xl backdrop-blur-md transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 stroke-[2]" aria-hidden="true" />
          <span className="tabular-nums">Seu Pedido ({totalCount})</span>
        </button>
      )}

      <a
        href={BUSINESS.whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp do Big Food Truck"
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#111111]/90 text-[#F2B035] shadow-xl backdrop-blur-md transition-colors hover:border-[#F2B035] hover:bg-[#F2B035] hover:text-[#111111] sm:h-12 sm:w-auto sm:gap-2 sm:px-4"
      >
        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F2B035] opacity-70" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-[#F2B035]" />
        </span>
        <MessageCircle className="h-5 w-5 stroke-[2]" aria-hidden="true" />
        <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] sm:inline">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}
