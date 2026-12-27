const MARQUEE_ITEMS = [
  "X-SALADA R$ 22",
  "X-BACON R$ 35",
  "X-TUDO R$ 50",
  "X-ESPECIAL DA CASA R$ 50",
  "BATATA C/ CHEDDAR E BACON",
  "PORÇÃO MISTA GG",
  "PIX, CRÉDITO E DÉBITO",
  "DELIVERY (49) 99176-9846",
];

export function KineticMarquee() {
  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-white/10 bg-[#141311] py-3.5 text-[#F7F3EA]"
      aria-label="Destaques do cardápio e formas de atendimento"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="font-serif text-sm font-semibold uppercase tracking-[0.16em] text-[#F7F3EA]/90 sm:text-base">
              {item}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F2B035]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
