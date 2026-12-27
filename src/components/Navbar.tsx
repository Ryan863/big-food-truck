"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { useOrder } from "@/context/OrderContext";

const NAV_LINKS = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#como-pedir", label: "Pedir Agora" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#localizacao", label: "Localização" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const { totalCount, openDrawer } = useOrder();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="#inicio"
          className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B035] rounded-md"
          aria-label="Big Food Truck — Voltar ao início"
        >
          <Image
            src="/images/logo-big-food-truck.png"
            alt="Logo oficial Big Food Truck — Lanches e Porções em Pinheiro Preto (PP)"
            width={140}
            height={117}
            priority
            className="h-11 w-auto sm:h-12 object-contain"
          />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F4EE]/80 transition-colors hover:text-[#F2B035]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Abrir meu pedido (${totalCount} ${totalCount === 1 ? "item" : "itens"})`}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              totalCount > 0
                ? "border-[#F2B035]/70 bg-[#F2B035]/15 text-[#F2B035] hover:bg-[#F2B035]/25"
                : "border-white/20 bg-white/[0.04] text-[#F7F4EE]/90 hover:border-white/40"
            }`}
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span className="hidden sm:inline">Meu Pedido</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded px-1 text-[11px] font-bold tabular-nums ${
                totalCount > 0
                  ? "bg-[#F2B035] text-[#111111]"
                  : "bg-white/10 text-[#F7F4EE]"
              }`}
            >
              {totalCount}
            </span>
          </button>

          <Link
            href="#cardapio"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F2B035] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] transition-colors hover:bg-[#D9961E]"
          >
            <span>Fazer Pedido</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={mobileOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 text-[#F7F4EE] transition-colors hover:border-[#F2B035] hover:text-[#F2B035] lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] px-6 py-6 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <Image
              src="/images/logo-big-food-truck.png"
              alt="Logo oficial Big Food Truck"
              width={120}
              height={100}
              className="h-11 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 text-[#F7F4EE] hover:border-[#F2B035] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Links mobile"
            className="my-auto flex flex-col gap-5 py-8"
          >
            {NAV_LINKS.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 border-b border-white/10 pb-3 font-serif text-3xl text-[#F7F4EE] transition-colors hover:text-[#F2B035]"
              >
                <span className="font-sans text-xs tracking-[0.2em] text-[#F2B035] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-5">
            <a
              href={BUSINESS.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#F2B035] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111]"
            >
              <MessageCircle className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              <span>Pedir no WhatsApp {BUSINESS.phoneDisplay}</span>
            </a>
            <p className="text-center text-xs text-[#F7F4EE]/60">
              {BUSINESS.address}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
