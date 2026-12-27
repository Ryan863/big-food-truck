import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Star, Truck } from "lucide-react";
import { BUSINESS } from "@/data/business";

const HERO_PILLARS = [
  {
    icon: Star,
    title: "Nota 5,0 ★ no Google",
    detail: `Avaliações verificadas (${BUSINESS.googleRating.reviewCount} avaliações)`,
  },
  {
    icon: Truck,
    title: "No Local, Retirada & Delivery",
    detail: "Incluindo entrega sem contato",
  },
  {
    icon: Clock,
    title: "Todos os Dias",
    detail: "17h30–23h30 (IG) / 18h–22h30 (Maps)",
  },
  {
    icon: MapPin,
    title: "Fácil Acesso na Praça",
    detail: "Estacionamento grátis e acessibilidade",
  },
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#111111]"
    >
      {/* Background full-bleed photography */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-desktop.jpg"
          alt="Hambúrguer raiz, lanches e porções do Big Food Truck na Praça de Pinheiro Preto (PP) - SC"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center md:block"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Hambúrguer raiz, lanches e porções do Big Food Truck na Praça de Pinheiro Preto (PP) - SC"
          fill
          priority
          sizes="100vw"
          className="block object-cover object-center md:hidden"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/85 to-[#111111]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/55"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Left Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-14 pb-10 sm:px-6 sm:pt-20 lg:px-8">
        <div className="max-w-2xl">
          <div className="hero-stagger mb-5 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#F2B035]" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2B035]">
              {BUSINESS.eyebrow}
            </p>
          </div>

          <h1 className="hero-stagger font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.015em] text-[#F7F4EE] sm:text-5xl md:text-6xl">
            Hambúrguer raiz, lanches e porções na{" "}
            <em className="font-normal italic text-[#F2B035]">
              Praça de Pinheiro Preto (PP)
            </em>
            .
          </h1>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#F7F4EE]/80 sm:text-lg">
            Lanches na chapa, porções de filé de tilápia, polenta com queijo,
            batata e queijo frito (P, M ou 300g), chopp e refrigerantes com
            atendimento no local, retirada e delivery em Pinheiro Preto.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#cardapio"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#F2B035] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] transition-colors hover:bg-[#D9961E]"
            >
              <span>Montar Pedido no Cardápio</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </Link>

            <a
              href={BUSINESS.whatsappCatalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-[#F7F4EE]/30 bg-white/[0.03] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EE] backdrop-blur-sm transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
            >
              <span>Ver Catálogo no WhatsApp</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 4 Translucent Pillars over Full-Bleed Hero */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8 lg:pb-10">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="hero-stagger flex items-start gap-3.5 rounded-md border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#F2B035]/30 bg-[#F2B035]/10 text-[#F2B035]">
                  <Icon className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F7F4EE]">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/70 tabular-nums">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
