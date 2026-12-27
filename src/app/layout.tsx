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

const SITE_URL = "https://big-food-truck.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: "Big Food Truck | Lanches e Porções em Pinheiro Preto (PP) - SC",
  description:
    "Lanches, hambúrgueres raiz, porções (tilápia, polenta, batata e queijo frito), chopp e refrigerantes na Praça de Pinheiro Preto (PP) - SC. Consumo no local, retirada e delivery.",
  keywords: [
    "lanches em Pinheiro Preto",
    "lanches em pp",
    "porções em Pinheiro Preto",
    "delivery em Pinheiro Preto",
    "Big Food Truck",
    "hambúrguer raiz Pinheiro Preto",
    "food truck Pinheiro Preto",
    "chopp Pinheiro Preto",
  ],
  openGraph: {
    title: "Big Food Truck | Lanches e Porções em Pinheiro Preto (PP) - SC",
    description:
      "Lanches, hambúrgueres raiz, porções (tilápia, polenta, batata e queijo frito), chopp e refrigerantes na Praça de Pinheiro Preto (PP) - SC.",
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1600,
        height: 900,
        alt: "Hambúrguer raiz, lanches e porções do Big Food Truck em Pinheiro Preto (PP) - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Big Food Truck | Lanches e Porções em Pinheiro Preto (PP) - SC",
    description:
      "Lanches, hambúrgueres raiz, porções e bebida gelada na Praça de Pinheiro Preto (PP) - SC.",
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
    "Lanchonete e Food Truck na Praça de Pinheiro Preto (PP) - SC com hambúrgueres raiz, lanches, porções P/M ou combo 300g, chopp e refrigerantes.",
  telephone: "+55-49-99176-9846",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-desktop.jpg`,
  sameAs: [BUSINESS.instagramUrl],
  servesCuisine: ["Hambúrgueres", "Lanches", "Porções"],
  areaServed: "Pinheiro Preto - SC",
  paymentAccepted:
    "Cartão de crédito, Cartão de débito, Pagamento por aproximação (NFC)",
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
  hasMenu: {
    "@type": "Menu",
    name: "Cardápio Big Food Truck",
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Lanches e Hambúrgueres",
        hasMenuItem: [
          {
            "@type": "MenuItem",
            name: "Hambúrgueres Raiz e Lanches",
          },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Porções (P, M ou Combo 300g)",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Filé de Tilápia" },
          { "@type": "MenuItem", name: "Polenta com Queijo" },
          { "@type": "MenuItem", name: "Batata Frita" },
          { "@type": "MenuItem", name: "Queijo Frito" },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Bebidas",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Chopp" },
          { "@type": "MenuItem", name: "Refrigerantes" },
          { "@type": "MenuItem", name: "Outras Bebidas" },
        ],
      },
    ],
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
