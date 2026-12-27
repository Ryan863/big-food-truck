import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUp,
  AtSign,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageCircle,
  Truck,
} from "lucide-react";
import { BUSINESS } from "@/data/business";

const FOOTER_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#cardapio", label: "Cardápio Completo" },
  { href: "#destaque", label: "Porção Mista GG" },
  { href: "#estrutura", label: "O Espaço na Praça" },
  { href: "#localizacao", label: "Mapa e Horários" },
];

// Brasas decorativas (posições fixas = sem diferença server/client)
const EMBERS = [
  { left: 5, delay: 0, dur: 9, drift: 24 },
  { left: 12, delay: 3.2, dur: 11, drift: -18 },
  { left: 20, delay: 1.4, dur: 8, drift: 30 },
  { left: 28, delay: 5.1, dur: 12, drift: -26 },
  { left: 36, delay: 2.2, dur: 9.5, drift: 14 },
  { left: 44, delay: 6.4, dur: 10, drift: -12 },
  { left: 52, delay: 0.8, dur: 8.5, drift: 22 },
  { left: 60, delay: 4.3, dur: 11.5, drift: -30 },
  { left: 68, delay: 2.9, dur: 9, drift: 18 },
  { left: 76, delay: 7.2, dur: 10.5, drift: -20 },
  { left: 84, delay: 1.1, dur: 8, drift: 26 },
  { left: 92, delay: 5.6, dur: 12, drift: -14 },
];

export function ClosingFooter() {
  return (
    <>
      {/* Pré-rodapé: fogo, brasas e fotos reais */}
      <section className="relative isolate overflow-hidden bg-[#0D0C0B] py-20 text-[#F7F3EA] sm:py-28">
        {/* Foto real da praça em duotone âmbar */}
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <Image
            src="/images/local-praca-real.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-[#F2B035] mix-blend-color opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0C0B] via-[#0D0C0B]/72 to-[#0A0A09]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_105%,rgba(242,176,53,0.32),transparent_62%)]" />
          <div
            className="absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px]"
            style={{
              maskImage:
                "radial-gradient(ellipse at 50% 40%, #000 20%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 50% 40%, #000 20%, transparent 75%)",
            }}
          />
        </div>

        {/* Letreiro em contorno atrás do conteúdo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-serif text-[30vw] font-bold uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(242,176,53,0.16)] lg:text-[22rem]"
        >
          Fome?
        </span>

        {/* Brasas subindo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-full overflow-hidden" aria-hidden="true">
          {EMBERS.map((e, i) => (
            <span
              key={i}
              className="ember absolute bottom-0 h-1.5 w-1.5 rounded-full bg-[#F2B035] blur-[1px]"
              style={
                {
                  left: `${e.left}%`,
                  "--ember-delay": `${e.delay}s`,
                  "--ember-dur": `${e.dur}s`,
                  "--ember-drift": `${e.drift}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="reveal-section mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2B035]">
              <span className="h-[1px] w-8 bg-[#F2B035]" aria-hidden="true" />
              {BUSINESS.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-5xl font-bold uppercase leading-[0.98] text-[#F7F3EA] sm:text-6xl lg:text-7xl">
              Bateu a fome em Pinheiro Preto?{" "}
              <span className="text-[#F2B035]">Peça direto pelo WhatsApp</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F3EA]/75">
              Lanches na chapa, porções P, M, G e GG e bebida gelada todos os
              dias das 17h30 às 22h30 — na praça, retirada ou delivery.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={BUSINESS.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#F2B035] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0D0C0B] shadow-[0_0_40px_-8px_rgba(242,176,53,0.7)] transition-colors hover:bg-[#D9961E]"
              >
                <MessageCircle className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
                <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </a>

              <Link
                href="#cardapio"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-white/25 bg-white/[0.03] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F7F3EA] backdrop-blur-sm transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
              >
                <span>Montar Pedido</span>
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2.5 text-xs font-semibold text-[#F7F3EA]/85">
              <li className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5">
                <CreditCard className="h-3.5 w-3.5 text-[#F2B035]" aria-hidden="true" />
                Pix · Crédito · Débito
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#F2B035]" aria-hidden="true" />
                {BUSINESS.hours.mainHours}
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5">
                <Truck className="h-3.5 w-3.5 text-[#F2B035]" aria-hidden="true" />
                Delivery
              </li>
            </ul>
          </div>

          {/* Fotos reais sobrepostas */}
          <div className="relative mx-auto h-[21rem] w-full max-w-sm sm:h-[26rem] lg:col-span-5 lg:max-w-none">
            <figure className="absolute top-0 left-0 w-[58%] -rotate-6 overflow-hidden rounded-xl border border-[#F2B035]/35 bg-[#141311] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/porcao-mista-real.jpg"
                  alt="Porção Mista GG real do Big Food Truck"
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <figure className="absolute right-0 bottom-0 w-[58%] rotate-[5deg] overflow-hidden rounded-xl border border-[#F2B035]/35 bg-[#141311] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/petisco-misto-real.jpg"
                  alt="Petisco Misto GG real do Big Food Truck"
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Rodapé editorial em 4 colunas com borda superior de queijo cheddar derretendo */}
      <footer className="relative overflow-hidden bg-[#0A0A09] pt-24 pb-10 text-[#F7F3EA] sm:pt-28">
        {/* Queijo derretendo na divisória superior — contido no topo, sem interferir no conteúdo do rodapé */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 z-20 select-none overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 68"
            preserveAspectRatio="none"
            className="block h-11 w-full drop-shadow-[0_6px_14px_rgba(242,176,53,0.3)] sm:h-14"
          >
            <defs>
              <linearGradient id="cheeseDripGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFD466" />
                <stop offset="55%" stopColor="#F2B035" />
                <stop offset="100%" stopColor="#C97A10" />
              </linearGradient>
            </defs>
            <path
              fill="url(#cheeseDripGrad)"
              d="M0,0 L1440,0 L1440,10 C1408,10 1396,34 1378,34 C1360,34 1354,12 1326,12 C1298,12 1288,52 1266,52 C1244,52 1238,14 1204,14 C1170,14 1158,28 1138,28 C1118,28 1108,10 1072,10 C1038,10 1028,44 1006,44 C984,44 976,12 940,12 C906,12 894,60 870,60 C846,60 838,14 802,14 C768,14 756,30 734,30 C712,30 704,11 668,11 C634,11 622,48 598,48 C574,48 566,13 530,13 C496,13 484,26 462,26 C440,26 432,12 394,12 C358,12 346,56 322,56 C298,56 290,14 252,14 C218,14 206,36 184,36 C162,36 154,11 118,11 C84,11 72,44 50,44 C28,44 20,12 0,12 Z"
            />
            {/* Brilho sutil de queijo derretido nas gotas principais */}
            <path
              fill="none"
              stroke="#FFF3C4"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
              d="M46,24 C45,32 46,37 49,39 M318,28 C317,39 318,47 321,50 M594,24 C593,34 594,40 597,42 M866,28 C865,41 866,50 869,54 M1262,26 C1261,36 1262,43 1265,46"
            />
          </svg>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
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
                    <CreditCard className="h-3 w-3 text-[#F2B035]" aria-hidden="true" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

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

            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B035]">
                Onde Estamos
              </p>
              <div className="mt-4 space-y-3 text-sm text-[#F7F3EA]/75">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" aria-hidden="true" />
                  <span>{BUSINESS.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {BUSINESS.hours.days} · {BUSINESS.hours.mainHours}
                  </span>
                </p>
              </div>
            </div>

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
                  <MessageCircle className="h-4 w-4 text-[#F2B035]" aria-hidden="true" />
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
