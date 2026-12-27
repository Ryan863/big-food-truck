import {
  ArrowRight,
  AtSign,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { BUSINESS, STRUCTURE_FEATURES } from "@/data/business";

export function LocationAndReviewsSection() {
  return (
    <section
      id="localizacao"
      className="relative bg-[#F7F4EE] py-20 text-[#111111] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Google Reviews Band (No invented quotes or reviewer names) */}
        <div className="reveal-section flex flex-col justify-between gap-6 rounded-md border border-[#111111]/10 bg-[#1A1917] p-7 text-[#F7F4EE] sm:p-10 md:flex-row md:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-5xl font-semibold text-[#F2B035] tabular-nums sm:text-6xl">
                {BUSINESS.googleRating.score}
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-[#F7F4EE]/60">
                / 5,0
              </span>
            </div>

            <div>
              <div className="flex items-center gap-1 text-[#F2B035]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#F2B035] stroke-[#F2B035]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-2 text-base font-semibold text-[#F7F4EE]">
                Avaliação no Google ({BUSINESS.googleRating.reviewCount}{" "}
                avaliações)
              </p>
              <p className="mt-0.5 text-xs text-[#F7F4EE]/70">
                Nota pública registrada no perfil do Big Food Truck no Google
                Maps.
              </p>
            </div>
          </div>

          <a
            href={BUSINESS.googleMapsPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F4EE] transition-colors hover:border-[#F2B035] hover:text-[#F2B035]"
          >
            <span>Ver no Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
          </a>
        </div>

        {/* Split Location, Transparent Hours & Contact Card */}
        <div
          id="contato"
          className="reveal-section mt-10 grid grid-cols-1 overflow-hidden rounded-md border border-[#111111]/12 bg-white lg:grid-cols-12"
        >
          {/* Left Column: Address & Transparent Hours */}
          <div className="flex flex-col justify-between border-b border-[#111111]/10 p-7 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B87A14] tabular-nums">
                  04
                </span>
                <span
                  className="h-[1px] w-8 bg-[#111111]/25"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]/65">
                  Localização & Horários
                </span>
              </div>

              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#111111] sm:text-4xl">
                Na Praça de Pinheiro Preto, fácil de chegar.
              </h2>

              <div className="mt-6 flex items-start gap-3.5 rounded-md border border-[#111111]/10 bg-[#F7F4EE] p-5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B87A14] stroke-[1.75]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]/60">
                    Endereço
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#111111]">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>

              {/* Hours Divergence Displayed Transparently */}
              <div className="mt-5 rounded-md border border-[#111111]/10 bg-[#FAF8F4] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]/70">
                  <Clock className="h-4 w-4 text-[#B87A14] stroke-[1.75]" aria-hidden="true" />
                  <span>Funcionamento: {BUSINESS.hours.days}</span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-md border border-[#111111]/10 bg-white p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]/55">
                      Instagram oficial
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#111111] tabular-nums">
                      {BUSINESS.hours.instagramHours}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#111111]/10 bg-white p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]/55">
                      Google Maps
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#111111] tabular-nums">
                      {BUSINESS.hours.googleMapsHours}
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-xs leading-relaxed text-[#111111]/75">
                  {BUSINESS.hours.notice}
                </p>
              </div>

              {/* Embedded Google Map */}
              <div className="mt-5 overflow-hidden rounded-md border border-[#111111]/12 bg-[#EDE8DE]">
                <iframe
                  title="Mapa de localização do Big Food Truck na Praça de Pinheiro Preto - SC"
                  src={BUSINESS.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-60 w-full border-0 sm:h-64"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={BUSINESS.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#111111] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2B035] transition-colors hover:bg-[#1A1917]"
              >
                <Navigation className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                <span>Traçar Rota no Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Structure, Payment & Direct Channels */}
          <div className="flex flex-col justify-between bg-[#FAF8F4] p-7 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]/60">
                Estrutura & Pagamento Confirmados
              </p>

              <ul className="mt-4 space-y-3">
                {STRUCTURE_FEATURES.map((feat) => (
                  <li key={feat.id} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B87A14] stroke-[2]"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-snug text-[#111111]/85">
                      <strong className="font-semibold text-[#111111]">
                        {feat.title}:
                      </strong>{" "}
                      {feat.description}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2.5 rounded-md border border-[#111111]/10 bg-white px-4 py-3 text-xs font-medium text-[#111111]/80">
                <CreditCard
                  className="h-4 w-4 shrink-0 text-[#B87A14] stroke-[1.75]"
                  aria-hidden="true"
                />
                <span>
                  Aceitamos cartões de crédito, débito e pagamento por
                  aproximação (NFC).
                </span>
              </div>
            </div>

            <div className="mt-8 border-t border-[#111111]/10 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]/60">
                Canais Diretos
              </p>

              <div className="mt-3.5 flex flex-col gap-2.5">
                <a
                  href={BUSINESS.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between rounded-md bg-[#F2B035] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition-colors hover:bg-[#D9961E]"
                >
                  <span className="inline-flex items-center gap-2 tabular-nums">
                    <MessageCircle className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                    WhatsApp {BUSINESS.phoneDisplay}
                  </span>
                  <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS.whatsappCatalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between rounded-md border border-[#111111]/20 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition-colors hover:border-[#111111]"
                >
                  <span>Catálogo Oficial no WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={BUSINESS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#111111]/15 bg-white px-3 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111]"
                  >
                    <AtSign className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    <span>{BUSINESS.instagramHandle}</span>
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#111111]/15 bg-white px-3 py-2 text-xs font-semibold text-[#111111] tabular-nums transition-colors hover:border-[#111111]"
                  >
                    <Phone className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    <span>Ligar Agora</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
