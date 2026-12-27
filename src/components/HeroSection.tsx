import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Star } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { GlowingBorder } from "./motion/GlowingBorder";
import { MagneticButton } from "./motion/MagneticButton";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[86vh] w-full flex-col justify-between overflow-hidden bg-[#0D0C0B]"
    >
      {/* Monumental Subtle Watermark Behind Photography */}
      <div
        aria-hidden="true"
        className="hero-watermark pointer-events-none absolute inset-x-0 top-12 z-0 select-none overflow-hidden text-center opacity-[0.04] sm:top-8"
      >
        <span className="font-serif text-[20vw] font-bold uppercase leading-none tracking-tight text-[#F7F3EA] whitespace-nowrap">
          BIG FOOD TRUCK
        </span>
      </div>

      {/* Full-Bleed Uncluttered Photography */}
      <div className="pointer-events-none absolute inset-0 z-0">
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
          className="block object-cover object-bottom md:hidden"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0D0C0B] via-[#0D0C0B]/82 to-[#0D0C0B]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B] via-transparent to-[#0D0C0B]/55"
          aria-hidden="true"
        />
      </div>

      {/* Clean Left Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-16 pb-10 sm:px-6 sm:pt-20 lg:px-8">
        <div className="max-w-xl">
          <div className="hero-stagger mb-4 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#F2B035]" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2B035]">
              {BUSINESS.eyebrow}
            </p>
          </div>

          <h1 className="hero-stagger font-serif text-5xl font-bold uppercase leading-[0.98] tracking-tight text-[#F7F3EA] sm:text-6xl lg:text-7xl">
            Lanches raiz &{" "}
            <span className="text-[#F2B035]">porções na praça</span>
          </h1>

          <p className="hero-stagger mt-5 max-w-lg text-base leading-relaxed text-[#F7F3EA]/80 sm:text-lg">
            Hambúrgueres na chapa a partir de R$ 12, porções P, M, G e GG e
            bebida gelada em Pinheiro Preto — no local, retirada ou delivery.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <GlowingBorder innerClassName="bg-[#F2B035]">
                <Link
                  href="#cardapio"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E]"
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
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F3EA]/80 underline-offset-4 transition-colors hover:text-[#F2B035] hover:underline"
            >
              <span>Ver catálogo no WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Minimalist Inline Metrics Bar (Zero Clutter) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="hero-stagger inline-flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-[#F7F3EA]">
          <div className="flex items-center gap-2.5">
            <Star
              className="h-4 w-4 fill-[#F2B035] text-[#F2B035]"
              aria-hidden="true"
            />
            <span className="font-serif text-xl font-bold tabular-nums text-[#F2B035]">
              {BUSINESS.googleRating.score}
            </span>
            <span className="text-xs text-[#F7F3EA]/70">
              Google ({BUSINESS.googleRating.reviewCount} avaliações)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Clock
              className="h-4 w-4 text-[#F2B035] stroke-[1.75]"
              aria-hidden="true"
            />
            <span className="font-serif text-xl font-bold tabular-nums">
              17h30–22h30
            </span>
            <span className="text-xs text-[#F7F3EA]/70">Todos os dias</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin
              className="h-4 w-4 text-[#F2B035] stroke-[1.75]"
              aria-hidden="true"
            />
            <span className="font-serif text-xl font-bold">
              Local · Retirada
            </span>
            <span className="text-xs text-[#F7F3EA]/70">e Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
