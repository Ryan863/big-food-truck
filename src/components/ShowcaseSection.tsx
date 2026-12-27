import Image from "next/image";
import {
  Accessibility,
  Car,
  CreditCard,
  ExternalLink,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SpotlightCard } from "./motion/SpotlightCard";

export function ShowcaseSection() {
  return (
    <section
      id="estrutura"
      className="relative bg-[#0D0C0B] py-20 text-[#F7F3EA] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-section max-w-2xl">
          <div className="mb-2 flex items-center gap-3">
            <span className="font-serif text-sm font-bold tracking-[0.2em] text-[#F2B035] tabular-nums">
              02
            </span>
            <span className="h-[1px] w-8 bg-white/25" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F7F3EA]/65">
              O Espaço na Praça
            </span>
          </div>

          <h2 className="font-serif text-4xl font-bold uppercase leading-[1.02] text-[#F7F3EA] sm:text-5xl">
            Estrutura real na Praça Municipal de Pinheiro Preto
          </h2>
        </div>

        {/* 21st.dev Bento Grid + Spotlight Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[13.5rem]">
          {/* Primary Aerial Photo Card */}
          <SpotlightCard className="md:col-span-2 md:row-span-2 min-h-[20rem]">
            <div className="relative h-full w-full">
              <Image
                src="/images/local-praca-real.jpg"
                alt="Vista aérea real do Big Food Truck e mesas ao ar livre na Praça Municipal de Pinheiro Preto - SC"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover transition-transform duration-700 group-hover/spotlight:scale-[1.02]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B] via-[#0D0C0B]/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-6 bottom-6 left-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D0C0B]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F2B035] backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Av. Mal. Castelo Branco, 1258</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-bold uppercase text-[#F7F3EA] sm:text-3xl">
                  Mesas ao ar livre em frente à Praça Municipal
                </h3>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#F7F3EA]/80 sm:text-sm">
                  Venha com a família e amigos curtir o fim de tarde e a noite
                  em Pinheiro Preto, com estacionamento gratuito ao lado do
                  trailer.
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Google Rating Card */}
          <SpotlightCard className="p-6">
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[#F2B035]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#F2B035] stroke-[#F2B035]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <a
                  href={BUSINESS.googleMapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ver avaliações no Google Maps"
                  className="text-[#F7F3EA]/60 transition-colors hover:text-[#F2B035]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div>
                <p className="font-serif text-4xl font-bold text-[#F2B035] tabular-nums">
                  {BUSINESS.googleRating.score} ★
                </p>
                <p className="mt-1 text-sm font-semibold text-[#F7F3EA]">
                  Avaliação no Google ({BUSINESS.googleRating.reviewCount}{" "}
                  avaliações)
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Payment Card */}
          <SpotlightCard className="p-6">
            <div className="flex h-full flex-col justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F2B035]/30 bg-[#F2B035]/10 text-[#F2B035]">
                <CreditCard className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold uppercase text-[#F7F3EA]">
                  Pix, Crédito e Débito
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F7F3EA]/70">
                  Pagamento prático no local, na retirada no balcão ou no
                  delivery.
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Structure Strip */}
          <SpotlightCard className="md:col-span-3 p-6">
            <div className="grid h-full grid-cols-1 items-center gap-6 sm:grid-cols-3">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F2B035]/30 bg-[#F2B035]/10 text-[#F2B035]">
                  <Car className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#F7F3EA]">
                    Estacionamento Gratuito
                  </h3>
                  <p className="mt-1 text-xs text-[#F7F3EA]/70">
                    Vagas gratuitas na rua e no local para buscar ou ficar na
                    praça.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F2B035]/30 bg-[#F2B035]/10 text-[#F2B035]">
                  <Accessibility className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#F7F3EA]">
                    Banheiro Acessível
                  </h3>
                  <p className="mt-1 text-xs text-[#F7F3EA]/70">
                    Acessibilidade para cadeirantes no espaço de atendimento.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F2B035]/30 bg-[#F2B035]/10 text-[#F2B035]">
                  <Users className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#F7F3EA]">
                    Famílias &amp; Grupos
                  </h3>
                  <p className="mt-1 text-xs text-[#F7F3EA]/70">
                    Espaço aberto indicado para famílias com crianças e grupos.
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
