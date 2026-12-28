import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Star, Truck } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { GlowingBorder } from "./motion/GlowingBorder";
import { MagneticButton } from "./motion/MagneticButton";

const METRICS = [
  {
    icon: Star,
    value: BUSINESS.googleRating.score,
    label: `Google · ${BUSINESS.googleRating.reviewCount} avaliações`,
    filled: true,
  },
  {
    icon: Clock,
    value: "17h30–22h30",
    label: "Todos os dias",
    filled: false,
  },
  {
    icon: Truck,
    value: "Delivery",
    label: "Local · Retirada",
    filled: false,
  },
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex w-full flex-col overflow-hidden bg-[#0D0C0B] md:min-h-[86vh] md:justify-between"
    >
      {/* Marca d'água monumental (desktop) */}
      <div
        aria-hidden="true"
        className="hero-watermark pointer-events-none absolute inset-x-0 top-8 z-0 hidden select-none overflow-hidden text-center opacity-[0.04] md:block"
      >
        <span className="whitespace-nowrap font-serif text-[20vw] font-bold uppercase leading-none tracking-tight text-[#F7F3EA]">
          BIG FOOD TRUCK
        </span>
      </div>

      {/* Foto: bloco visível no topo no mobile; full-bleed atrás no desktop */}
      <div className="pointer-events-none relative z-0 h-[44svh] min-h-[280px] w-full md:absolute md:inset-0 md:h-auto">
        <Image
          src="/images/hero-desktop.jpg"
          alt="Hambúrguer raiz, lanches e porções do Big Food Truck na Praça de Pinheiro Preto - SC"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-right md:block"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Hambúrguer raiz, lanches e porções do Big Food Truck na Praça de Pinheiro Preto - SC"
          fill
          priority
          sizes="100vw"
          className="block object-cover object-[50%_80%] md:hidden"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B] via-[#0D0C0B]/25 to-[#0D0C0B]/30 md:bg-gradient-to-r md:from-[#0D0C0B] md:via-[#0D0C0B]/82 md:to-[#0D0C0B]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden bg-gradient-to-t from-[#0D0C0B] via-transparent to-[#0D0C0B]/55 md:block"
          aria-hidden="true"
        />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto -mt-16 flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-6 sm:px-6 md:mt-0 md:pt-20 md:pb-10 lg:px-8">
        <div className="max-w-xl">
          <div className="hero-stagger mb-3 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#F2B035]" aria-hidden="true" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2B035] sm:text-[11px] sm:tracking-[0.22em]">
              {BUSINESS.eyebrow}
            </p>
          </div>

          <h1 className="hero-stagger font-serif text-[2.7rem] font-bold uppercase leading-[0.98] tracking-tight text-[#F7F3EA] sm:text-6xl lg:text-7xl">
            Lanches raiz &{" "}
            <span className="text-[#F2B035]">porções na praça</span>
            <span className="sr-only"> em Pinheiro Preto - SC</span>
          </h1>

          <p className="hero-stagger mt-4 max-w-lg text-[15px] leading-relaxed text-[#F7F3EA]/80 sm:text-lg">
            Hambúrgueres na chapa a partir de R$ 12, porções P, M, G e GG e
            bebida gelada em Pinheiro Preto — no local, retirada ou delivery.
          </p>

          <div className="hero-stagger mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <MagneticButton className="block w-full sm:w-auto">
              <GlowingBorder innerClassName="bg-[#F2B035]">
                <Link
                  href="#cardapio"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E]"
                >
                  <span>Montar Meu Pedido</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </Link>
              </GlowingBorder>
            </MagneticButton>

            <a
              href={BUSINESS.whatsappCatalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F3EA]/80 underline-offset-4 transition-colors hover:text-[#F2B035] hover:underline"
            >
              <span>Ver catálogo no WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Métricas: grade de 3 colunas, limpa e alinhada */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 md:pb-8 lg:px-8">
        <div className="hero-stagger grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.035] backdrop-blur-sm md:inline-grid md:min-w-[34rem]">
          {METRICS.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="flex flex-col items-center gap-0.5 px-2 py-3 text-center sm:px-5 md:flex-row md:items-center md:gap-3 md:text-left"
              >
                <Icon
                  className={`h-4 w-4 stroke-[1.75] text-[#F2B035] ${
                    m.filled ? "fill-[#F2B035]" : ""
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-serif text-base font-bold leading-tight tabular-nums text-[#F7F3EA] sm:text-xl">
                    {m.value}
                  </p>
                  <p className="text-[10px] leading-tight text-[#F7F3EA]/65 sm:text-xs">
                    {m.label}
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
