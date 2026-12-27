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
} from "lucide-react";
import { BUSINESS, STRUCTURE_FEATURES } from "@/data/business";

export function LocationAndReviewsSection() {
  return (
    <section
      id="localizacao"
      className="relative bg-[#F7F3EA] py-20 text-[#0D0C0B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          id="contato"
          className="reveal-section grid grid-cols-1 overflow-hidden rounded-xl border border-[#0D0C0B]/12 bg-white shadow-xs lg:grid-cols-12"
        >
          {/* Left Column: Address, Hours & Embedded Google Map */}
          <div className="flex flex-col justify-between border-b border-[#0D0C0B]/10 p-7 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-serif text-sm font-bold tracking-[0.2em] text-[#B87A14] tabular-nums">
                  03
                </span>
                <span
                  className="h-[1px] w-8 bg-[#0D0C0B]/25"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D0C0B]/65">
                  Localização &amp; Horários
                </span>
              </div>

              <h2 className="font-serif text-4xl font-bold uppercase leading-tight text-[#0D0C0B] sm:text-5xl">
                Na Praça de Pinheiro Preto, fácil de chegar
              </h2>

              <div className="mt-6 flex items-start gap-3.5 rounded-lg border border-[#0D0C0B]/10 bg-[#F7F3EA] p-4">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B87A14] stroke-[1.75]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D0C0B]/60">
                    Endereço Confirmado
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0D0C0B] sm:text-base">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-[#0D0C0B]/10 bg-[#FAF8F4] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0D0C0B]/75">
                    <Clock
                      className="h-4 w-4 text-[#B87A14] stroke-[1.75]"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS.hours.days}</span>
                  </div>
                  <span className="font-serif text-xl font-bold text-[#0D0C0B] tabular-nums">
                    {BUSINESS.hours.mainHours}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#0D0C0B]/70">
                  {BUSINESS.hours.notice}
                </p>
              </div>

              {/* Embedded Google Map */}
              <div className="mt-5 overflow-hidden rounded-lg border border-[#0D0C0B]/12 bg-[#EDE6D8]">
                <iframe
                  title="Mapa de localização do Big Food Truck na Av. Mal. Castelo Branco, 1258 em Pinheiro Preto - SC"
                  src={BUSINESS.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-60 w-full border-0 sm:h-64"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0D0C0B] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F2B035] transition-colors hover:bg-[#181614]"
              >
                <Navigation className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                <span>Traçar Rota no Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Structure, Payment & Direct Channels */}
          <div className="flex flex-col justify-between bg-[#FAF8F4] p-7 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D0C0B]/60">
                Atendimento &amp; Pagamento
              </p>

              <ul className="mt-4 space-y-3">
                {STRUCTURE_FEATURES.map((feat) => (
                  <li key={feat.id} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B87A14] stroke-[2]"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-snug text-[#0D0C0B]/85">
                      <strong className="font-semibold text-[#0D0C0B]">
                        {feat.title}:
                      </strong>{" "}
                      {feat.description}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2.5 rounded-lg border border-[#0D0C0B]/10 bg-white px-4 py-3 text-xs font-semibold text-[#0D0C0B]/85">
                <CreditCard
                  className="h-4 w-4 shrink-0 text-[#B87A14] stroke-[1.75]"
                  aria-hidden="true"
                />
                <span>Aceitamos Pix, Cartão de crédito e Cartão de débito.</span>
              </div>
            </div>

            <div className="mt-8 border-t border-[#0D0C0B]/10 pt-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D0C0B]/60">
                Canais Diretos
              </p>

              <div className="mt-3.5 flex flex-col gap-2.5">
                <a
                  href={BUSINESS.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between rounded-md bg-[#F2B035] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E]"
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
                  className="inline-flex min-h-[44px] items-center justify-between rounded-md border border-[#0D0C0B]/20 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0D0C0B] transition-colors hover:border-[#0D0C0B]"
                >
                  <span>Catálogo Oficial no WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={BUSINESS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0D0C0B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#0D0C0B] transition-colors hover:border-[#0D0C0B]"
                  >
                    <AtSign className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    <span>{BUSINESS.instagramHandle}</span>
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0D0C0B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#0D0C0B] tabular-nums transition-colors hover:border-[#0D0C0B]"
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
