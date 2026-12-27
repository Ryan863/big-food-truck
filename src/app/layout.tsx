import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/data/business";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://big-food-truck.vercel.app"),
  title: "Big Food Truck | Lanches, Pastel e Porções em Pinheiro Preto - SC",
  description:
    "Hambúrguer raiz, lanches, pastel, porções (filé de tilápia, polenta com queijo, batata e queijo frito), chopp e refrigerantes na Praça de Pinheiro Preto - SC. Atendimento no local, retirada e delivery.",
  keywords: [
    "Big Food Truck",
    "Pinheiro Preto",
    "hambúrguer raiz",
    "lanches Pinheiro Preto",
    "pastel Pinheiro Preto",
    "porções Pinheiro Preto",
    "chopp",
    "food truck Pinheiro Preto",
  ],
  openGraph: {
    title: "Big Food Truck — Lanches e Pastel na Praça de Pinheiro Preto, SC",
    description:
      "Monte seu pedido no cardápio interativo e envie direto pelo WhatsApp (49) 99176-9846. Atendimento no local, retirada e delivery.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1600,
        height: 900,
        alt: "Hambúrguer raiz artesanal do Big Food Truck em Pinheiro Preto - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Big Food Truck | Lanches e Pastel em Pinheiro Preto - SC",
    description:
      "Hambúrguer raiz, porções caprichadas e bebida gelada na Praça de Pinheiro Preto - SC.",
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FastFoodRestaurant",
  name: BUSINESS.name,
  description:
    "Lanchonete e Food Truck na Praça de Pinheiro Preto - SC com hambúrgueres raiz, lanches, pastel, porções P/M ou combo 300g, chopp e refrigerantes.",
  telephone: "+55-49-99176-9846",
  url: BUSINESS.instagramUrl,
  sameAs: [BUSINESS.instagramUrl],
  servesCuisine: ["Hambúrgueres", "Lanches", "Pastel", "Porções"],
  paymentAccepted: "Cartão de crédito, Cartão de débito, Pagamento por aproximação (NFC)",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Mal. Castelo Branco - Centro / Praça de Pinheiro Preto",
    addressLocality: "Pinheiro Preto",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "18:00",
      closes: "22:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: 2,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body className="min-h-screen bg-[#111111] text-[#F7F4EE] antialiased">
        <div
          className="grain-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.025]"
          aria-hidden="true"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
