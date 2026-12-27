"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { BUSINESS } from "@/data/business";

/**
 * Mapa incorporado. O iframe só é criado quando o bloco entra na tela e
 * já terminou a animação de reveal (evita o bug do Google Maps renderizar
 * o tile num canto quando o iframe nasce com layout/transform em transição).
 */
export function MapEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          timer = window.setTimeout(
            () => setSrc(BUSINESS.googleMapsEmbedUrl),
            900
          );
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative h-72 w-full overflow-hidden rounded-lg border border-[#0D0C0B]/12 bg-[#EDE6D8] sm:h-80"
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#0D0C0B]/55">
        <MapPin className="h-7 w-7" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em]">
          Carregando mapa…
        </span>
      </div>

      {src && (
        <iframe
          title="Mapa de localização do Big Food Truck na Av. Mal. Castelo Branco, 1258 em Pinheiro Preto - SC"
          src={src}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      )}

      <a
        href={BUSINESS.googleMapsPlaceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-3 bottom-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#0D0C0B]/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2B035] shadow-md backdrop-blur-sm transition-colors hover:bg-[#0D0C0B]"
      >
        <span>Abrir mapa</span>
        <ExternalLink className="h-3 w-3" aria-hidden="true" />
      </a>
    </div>
  );
}
