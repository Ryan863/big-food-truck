"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const MARQUEE_ITEMS = [
  "X-SALADA R$ 22",
  "X-BACON R$ 35",
  "X-TUDO R$ 50",
  "X-ESPECIAL DA CASA R$ 50",
  "BATATA C/ CHEDDAR E BACON",
  "PORÇÃO MISTA GG",
  "PETISCO MISTO GG",
  "PIX, CRÉDITO E DÉBITO",
  "DELIVERY (49) 99176-9846",
];

/**
 * Faixa de destaques em movimento contínuo (esquerda → direita → loop).
 * É uma faixa decorativa/informativa lenta; mantemos o movimento mesmo com
 * "reduzir animações" do sistema porque o usuário espera ver todos os itens
 * passando, e oferecemos botão de pausa (WCAG 2.2.2).
 */
export function KineticMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="marquee-wrapper relative border-y border-white/10 bg-[#141311] text-[#F7F3EA]"
      role="region"
      aria-label="Destaques do cardápio e formas de atendimento"
    >
      <div
        className="marquee-mask overflow-hidden py-4 sm:py-5"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%)",
        }}
      >
        <div
          className="animate-marquee flex w-max items-center will-change-transform"
          style={{ animationPlayState: paused ? "paused" : undefined }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center"
              aria-hidden={copy === 1}
            >
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${copy}-${item}`} className="flex items-center">
                  <span className="whitespace-nowrap px-6 font-serif text-lg font-semibold uppercase tracking-[0.14em] text-[#F7F3EA]/92 sm:px-9 sm:text-2xl">
                    {item}
                  </span>
                  <span
                    className="h-2 w-2 shrink-0 rotate-45 bg-[#F2B035]"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Retomar faixa de destaques" : "Pausar faixa de destaques"}
        className="absolute top-1/2 right-2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0D0C0B]/85 text-[#F2B035] backdrop-blur-sm transition-colors hover:border-[#F2B035] sm:inline-flex cursor-pointer"
      >
        {paused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
