import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  AtSign,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { GlowingBorder } from "./motion/GlowingBorder";

const FOOTER_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#cardapio", label: "Cardápio Completo" },
  { href: "#destaque", label: "Porção Mista GG" },
  { href: "#estrutura", label: "O Espaço na Praça" },
  { href: "#localizacao", label: "Mapa e Horários" },
];

export function ClosingFooter() {
  return (
    <>
      {/* Pre-Footer Atmospheric Closing CTA */}
      <section className="relative overflow-hidden bg-[#0D0C0B] py-20 text-[#F7F3EA] sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/closing-cta.jpg"
            alt="Big Food Truck — lanches, porções e delivery na Praça de Pinheiro Preto - SC"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-[#0D0C0B]/80 to-[#0D0C0B]/90"
            aria-hidden="true"
          />
        </div>

        <div className="reveal-section relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <GlowingBorder innerClassName="bg-[#141311]/95">
            <div className="px-6 py-10 text-center sm:px-10 sm:py-12">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2B035]">
                {BUSINESS.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold uppercase leading-[1.04] text-[#F7F3EA] sm:text-5xl">
                Bateu a fome em Pinheiro Preto? Peça direto pelo WhatsApp
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#F7F3EA]/75 sm:text-base">
                Lanches na chapa, porções P, M, G e GG e bebida gelada todos os
                dias das 17h30 às 22h30 — na praça, retirada ou delivery.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={BUSINESS.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#F2B035] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E]"
                >
                  <span>Chamar no WhatsApp</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </a>

                <Link
                  href="#cardapio"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F7F3EA] transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
                >
                  <span>Montar Pedido</span>
                </Link>
              </div>
            </div>
          </GlowingBorder>
        </div>
      </section>

      {/* Editorial 4-Column Footer */}
      <footer className="relative overflow-hidden border-t border-[#F2B035]/30 bg-[#0A0A09] pt-16 pb-10 text-[#F7F3EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Image
                src="/images/logo-big-food-truck.png"
                alt="Logo oficial Big Food Truck — Lanches e Porções em Pinheiro Preto"
                width={140}
                height={117}
                className="h-14 w-auto object-contain"
              />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F7F3EA]/70">
                Lanches raiz na chapa, porções para dividir e bebida gelada na
                Praça Municipal de Pinheiro Preto - SC.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Pix", "Crédito", "Débito"].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-[#F7F3EA]/85"
                  >
                    <CreditCard
                      className="h-3 w-3 text-[#F2B035]"
                      aria-hidden="true"
                    />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B035]">
                Navegação
              </p>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#F7F3EA]/75 transition-colors hover:text-[#F2B035]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location & Hours */}
            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B035]">
                Onde Estamos
              </p>
              <div className="mt-4 space-y-3 text-sm text-[#F7F3EA]/75">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    {BUSINESS.hours.days} · {BUSINESS.hours.mainHours}
                  </span>
                </p>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B035]">
                Atendimento &amp; Redes
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={BUSINESS.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2.5 rounded-md border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-[#F7F3EA] tabular-nums transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#F2B035]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp {BUSINESS.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2.5 rounded-md border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-[#F7F3EA] transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
                >
                  <AtSign className="h-4 w-4 text-[#F2B035]" aria-hidden="true" />
                  <span>Instagram {BUSINESS.instagramHandle}</span>
                </a>

                <a
                  href={BUSINESS.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between rounded-md border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-[#F7F3EA] transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
                >
                  <span>Rotas no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#F7F3EA]/50 sm:flex-row">
            <p>
              © {BUSINESS.name} — {BUSINESS.subtitle}. Pinheiro Preto, SC.
            </p>

            <a
              href="#inicio"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F7F3EA]/70 transition-colors hover:text-[#F2B035]"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
