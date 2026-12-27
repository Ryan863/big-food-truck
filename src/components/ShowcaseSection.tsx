import Image from "next/image";
import { BUSINESS } from "@/data/business";

const SHOWCASE_POINTS = [
  {
    number: "01",
    title: "Lanches & Hambúrgueres Raiz",
    description:
      "Preparo honesto e caprichado na chapa, feito na hora para comer na praça, retirar ou pedir no delivery.",
  },
  {
    number: "02",
    title: "Porções P, M ou Combo 300g",
    description:
      "Filé de tilápia, polenta com queijo, batata frita e queijo frito para dividir na praça ou levar.",
  },
  {
    number: "03",
    title: "Bebida Gelada",
    description:
      "Chopp e refrigerantes bem gelados para acompanhar o pedido no local ou na retirada.",
  },
  {
    number: "04",
    title: "Estrutura para Famílias & Grupos",
    description:
      "Banheiro acessível para cadeirantes e estacionamento gratuito na rua e no local.",
  },
];

export function ShowcaseSection() {
  return (
    <section
      id="estrutura"
      className="relative bg-[#111111] py-20 text-[#F7F4EE] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Photo Left */}
          <div className="reveal-section lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md border border-white/10 bg-[#1A1917]">
              <Image
                src="/images/showcase-chapa.jpg"
                alt="Hambúrguer raiz, porções crocantes e chopp gelado do Big Food Truck em Pinheiro Preto (PP)"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-5 bottom-5 left-5 border-t border-white/20 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2B035]">
                  {BUSINESS.eyebrow}
                </p>
              </div>
            </div>
          </div>

          {/* Numbered Editorial Pillars Right */}
          <div className="reveal-section lg:col-span-7">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#F2B035] tabular-nums">
                02
              </span>
              <span className="h-[1px] w-8 bg-white/25" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7F4EE]/65">
                Estrutura & Qualidade
              </span>
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-[1.1] text-[#F7F4EE] sm:text-4xl lg:text-5xl">
              Da chapa à mesa da Praça de Pinheiro Preto (PP).
            </h2>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {SHOWCASE_POINTS.map((point) => (
                <div
                  key={point.number}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-serif text-2xl font-semibold text-[#F2B035] tabular-nums sm:col-span-2">
                    {point.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg font-semibold text-[#F7F4EE]">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F7F4EE]/75">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
