import Image from "next/image";
import Link from "next/link";
import { ArrowRight, AtSign, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function ClosingFooter() {
  return (
    <>
      {/* Atmospheric Dark Closing CTA */}
      <section className="relative overflow-hidden bg-[#111111] py-24 text-[#F7F4EE] sm:py-28">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/closing-cta.jpg"
            alt="Big Food Truck — lanches, porções e delivery na Praça de Pinheiro Preto (PP) - SC"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/75 to-[#111111]/85"
            aria-hidden="true"
          />
        </div>

        <div className="reveal-section relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2B035]">
            {BUSINESS.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] text-[#F7F4EE] sm:text-5xl lg:text-6xl">
            Bateu a fome em Pinheiro Preto (PP)? Peça seus lanches e porções
            pelo WhatsApp.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#F7F4EE]/75 sm:text-base">
            Atendimento na praça, retirada ou delivery (inclusive sem contato)
            de segunda-feira a domingo.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={BUSINESS.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#F2B035] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] transition-colors hover:bg-[#D9961E]"
            >
              <span>Fazer Pedido Agora</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>

            <Link
              href="#cardapio"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-white/25 bg-white/[0.03] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EE] transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
            >
              <span>Voltar ao Cardápio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Institutional Footer */}
      <footer className="border-t border-white/10 bg-[#111111] py-12 text-[#F7F4EE]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex flex-col items-start gap-3">
            <Image
              src="/images/logo-big-food-truck.png"
              alt="Logo oficial Big Food Truck — Lanches e Porções em Pinheiro Preto (PP)"
              width={130}
              height={108}
              className="h-12 w-auto object-contain"
            />
            <p className="flex items-center gap-2 text-xs text-[#F7F4EE]/70">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#F2B035] stroke-[1.75]"
                aria-hidden="true"
              />
              <span>{BUSINESS.address}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#F7F4EE]/80">
            <a
              href={BUSINESS.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/10 px-4 py-2 tabular-nums transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
            >
              <MessageCircle className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/10 px-4 py-2 transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
            >
              <AtSign className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
              <span>{BUSINESS.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 px-4 pt-6 text-center text-[11px] tracking-[0.12em] text-[#F7F4EE]/45 sm:px-6 sm:text-left lg:px-8">
          <p>
            © {BUSINESS.name} — {BUSINESS.subtitle}. Pinheiro Preto, SC.
          </p>
        </div>
      </footer>
    </>
  );
}
