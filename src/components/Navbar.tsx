"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { formatCurrencyBRL } from "@/data/menu";
import { useOrder } from "@/context/OrderContext";

const NAV_LINKS = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#destaque", label: "Porção GG" },
  { href: "#estrutura", label: "Na Praça" },
  { href: "#localizacao", label: "Localização" },
];

export function Navbar() {
  const { totalCount, knownSubtotal, openDrawer } = useOrder();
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
    <>
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0D0C0B]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="#inicio"
          className="flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B035]"
          aria-label="Big Food Truck — Voltar ao início"
        >
          <Image
            src="/images/logo-big-food-truck.png"
            alt="Logo oficial Big Food Truck — Lanches e Porções em Pinheiro Preto"
            width={132}
            height={110}
            priority
            className="h-10 w-auto object-contain sm:h-11"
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
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F3EA]/80 transition-colors hover:text-[#F2B035]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Abrir meu pedido (${totalCount} ${
              totalCount === 1 ? "item" : "itens"
            })`}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
              totalCount > 0
                ? "border-[#F2B035]/70 bg-[#F2B035]/15 text-[#F2B035] hover:bg-[#F2B035]/25"
                : "border-white/20 bg-white/[0.04] text-[#F7F3EA]/90 hover:border-white/40"
            }`}
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span className="hidden sm:inline">Pedido</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded px-1 text-[11px] font-bold tabular-nums ${
                totalCount > 0
                  ? "bg-[#F2B035] text-[#0D0C0B]"
                  : "bg-white/10 text-[#F7F3EA]"
              }`}
            >
              {totalCount}
            </span>
            {knownSubtotal > 0 && (
              <span className="hidden border-l border-white/15 pl-2 text-[11px] font-bold text-[#F7F3EA] tabular-nums md:inline">
                {formatCurrencyBRL(knownSubtotal)}
              </span>
            )}
          </button>

          <Link
            href="#cardapio"
            className="hidden min-h-[42px] items-center gap-2 rounded-md bg-[#F2B035] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E] sm:inline-flex"
          >
            <span>Pedir Agora</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={mobileOpen}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-md border border-white/15 text-[#F7F3EA] transition-colors hover:border-[#F2B035] hover:text-[#F2B035] lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>

      {/* Fora do <header>: backdrop-filter cria um novo containing block e quebra o position:fixed */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
          className="fixed inset-0 z-[70] flex h-[100dvh] flex-col justify-between overflow-y-auto bg-[#0D0C0B] px-6 py-6 lg:hidden"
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
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 text-[#F7F3EA] hover:border-[#F2B035] cursor-pointer"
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
                className="flex items-baseline gap-4 border-b border-white/10 pb-3 font-serif text-3xl uppercase tracking-wide text-[#F7F3EA] transition-colors hover:text-[#F2B035]"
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
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#F2B035] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0D0C0B]"
            >
              <MessageCircle className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              <span>Pedir no WhatsApp {BUSINESS.phoneDisplay}</span>
            </a>
            <p className="text-center text-xs text-[#F7F3EA]/60">
              {BUSINESS.addressShort}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
