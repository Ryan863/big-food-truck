"use client";

import Image from "next/image";
import { Plus, Sparkles } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import { useOrder } from "@/context/OrderContext";
import { GlowingBorder } from "./motion/GlowingBorder";

const MISTA_INGREDIENTS = [
  "Batatinha frita",
  "Calabresa",
  "Frango",
  "Bife",
  "Cebola à milanesa",
  "Pão de alho",
  "Pepino",
  "Ovos de codorna",
];

export function FeaturedComboBanner() {
  const { addItem, openDrawer } = useOrder();

  const porcaoMista = MENU_ITEMS.find((i) => i.id === "porcao-mista-gg");
  const petiscoMisto = MENU_ITEMS.find((i) => i.id === "petisco-misto-gg");

  const handleQuickAdd = (id: "porcao-mista-gg" | "petisco-misto-gg") => {
    const target = id === "porcao-mista-gg" ? porcaoMista : petiscoMisto;
    if (!target) return;
    addItem(target);
    openDrawer();
  };

  return (
    <section
      id="destaque"
      className="bg-[#EDE6D8] py-14 text-[#0D0C0B] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlowingBorder innerClassName="bg-[#141311]">
          <div className="grid grid-cols-1 items-center gap-8 p-5 text-[#F7F3EA] sm:p-10 lg:grid-cols-12">
            {/* Duas fotos reais, lado a lado */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <figure className="relative aspect-[3/4] overflow-hidden rounded-lg border border-white/10 bg-[#0D0C0B]">
                <Image
                  src="/images/porcao-mista-real.jpg"
                  alt="Porção Mista GG real do Big Food Truck com batata frita, calabresa, frango, bife, cebola à milanesa, pão de alho, pepino e ovos de codorna"
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
                <figcaption className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-[#0D0C0B] to-transparent px-3 pt-8 pb-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2B035]">
                  Porção Mista GG
                </figcaption>
              </figure>
              <figure className="relative aspect-[3/4] overflow-hidden rounded-lg border border-white/10 bg-[#0D0C0B]">
                <Image
                  src="/images/petisco-misto-real.jpg"
                  alt="Petisco Misto GG do Big Food Truck com batata com cheddar, ovos de codorna, pepino agridoce, bife, frango e calabresa"
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
                <figcaption className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-[#0D0C0B] to-transparent px-3 pt-8 pb-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2B035]">
                  Petisco Misto GG
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F2B035]/35 bg-[#F2B035]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2B035]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ideal para compartilhar</span>
              </div>

              <h2 className="mt-4 font-serif text-3xl font-bold uppercase leading-[1.02] text-[#F7F3EA] sm:text-4xl lg:text-5xl">
                Porção Mista GG &amp; Petisco Misto GG
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#F7F3EA]/75 sm:text-base">
                Fotos reais da cozinha. A Porção Mista GG reúne 8 itens em uma
                única bandeja para dividir com a família e os amigos.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {MISTA_INGREDIENTS.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-md border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#F7F3EA]/90"
                  >
                    {ing}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => handleQuickAdd("porcao-mista-gg")}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#F2B035] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0D0C0B] transition-colors hover:bg-[#D9961E] cursor-pointer"
                >
                  <Plus className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  <span>Pedir Porção Mista GG</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickAdd("petisco-misto-gg")}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F7F3EA] transition-colors hover:border-[#F2B035] hover:text-[#F2B035] cursor-pointer"
                >
                  <Plus className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                  <span>Pedir Petisco Misto GG</span>
                </button>
              </div>
            </div>
          </div>
        </GlowingBorder>
      </div>
    </section>
  );
}
