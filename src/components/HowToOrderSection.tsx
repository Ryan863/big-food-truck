import { BUSINESS } from "@/data/business";

const ORDER_STEPS = [
  {
    number: "01",
    title: "Escolha no Cardápio ou Catálogo",
    description:
      "Navegue pelas categorias de lanches, pastel, porções e bebidas ou abra o catálogo oficial no WhatsApp.",
  },
  {
    number: "02",
    title: "Defina Tamanho, Quantidade e Observações",
    description:
      "Nas porções, selecione P, M ou Combo 300g e anote sabores ou preferências nas observações.",
  },
  {
    number: "03",
    title: `Envie pelo WhatsApp ${BUSINESS.phoneDisplay}`,
    description:
      "Escolha atendimento no local, retirada ou delivery e dispare o resumo pronto com um clique.",
  },
  {
    number: "04",
    title: "Confirme Valores e Receba ou Retire",
    description:
      "Nossa equipe confirma disponibilidade e valores na hora. Pague no crédito, débito ou aproximação (NFC).",
  },
];

export function HowToOrderSection() {
  return (
    <section
      id="como-pedir"
      className="relative bg-[#EDE8DE] py-20 text-[#111111] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-section max-w-2xl">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B87A14] tabular-nums">
              03
            </span>
            <span className="h-[1px] w-8 bg-[#111111]/25" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]/65">
              Como Fazer Seu Pedido
            </span>
          </div>

          <h2 className="font-serif text-3xl font-semibold leading-[1.1] text-[#111111] sm:text-4xl lg:text-5xl">
            Do cardápio direto para a chapa em quatro passos.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER_STEPS.map((step) => (
            <div
              key={step.number}
              className="reveal-card flex flex-col justify-between rounded-md border border-[#111111]/12 bg-[#F7F4EE] p-6"
            >
              <div>
                <span className="font-serif text-4xl font-semibold text-[#B87A14] tabular-nums">
                  {step.number}
                </span>
                <div
                  className="my-4 h-[1px] w-full bg-[#111111]/10"
                  aria-hidden="true"
                />
                <h3 className="text-base font-semibold leading-snug text-[#111111]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]/70">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
