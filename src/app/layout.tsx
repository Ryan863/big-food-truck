import type { Metadata } from "next";
import { Oswald, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/data/business";
import "./globals.css";

const displayFont = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
  applicationName: "Big Food Truck",
  alternates: {
    canonical: "/",
  },
  title: "Big Food Truck | Lanches e Porções em Pinheiro Preto - SC",
  description:
    "Lanches na chapa a partir de R$ 12, porções (batata frita, porção mista GG, tilápia e queijo frito) e refrigerantes na Praça Municipal de Pinheiro Preto - SC. Chopp na hora, apenas no local. Consumo no local, retirada e delivery.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "lanches em Pinheiro Preto",
    "porções em Pinheiro Preto",
    "delivery em Pinheiro Preto",
    "Big Food Truck",
    "hambúrguer raiz Pinheiro Preto",
    "food truck Pinheiro Preto",
    "porção mista Pinheiro Preto",
    "chopp Pinheiro Preto",
  ],
  openGraph: {
    siteName: "Big Food Truck",
    title: "Big Food Truck | Lanches e Porções em Pinheiro Preto - SC",
    description:
      "Lanches na chapa, porções P, M, G e GG e refrigerantes na Av. Mal. Castelo Branco, 1258 — Praça Municipal de Pinheiro Preto - SC.",
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1600,
        height: 900,
        alt: "Hambúrguer raiz, lanches e porções do Big Food Truck em Pinheiro Preto - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Big Food Truck | Lanches e Porções em Pinheiro Preto - SC",
    description:
      "Lanches, hambúrgueres raiz, porções e bebida gelada na Praça Municipal de Pinheiro Preto - SC.",
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: BUSINESS.name,
      alternateName: "Big Food Truck Pinheiro Preto",
      url: SITE_URL,
    },
    {
      "@type": "FastFoodRestaurant",
      name: BUSINESS.name,
      description:
        "Lanchonete e Food Truck na Praça Municipal de Pinheiro Preto - SC com lanches na chapa, porções P/M/G e GG, chopp (apenas no local) e refrigerantes.",
      telephone: "+55-49-99176-9846",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: [`${SITE_URL}/images/hero-desktop.jpg`, `${SITE_URL}/icon-512.png`],
      sameAs: [BUSINESS.instagramUrl],
      servesCuisine: ["Hambúrgueres", "Lanches", "Porções"],
      areaServed: "Pinheiro Preto - SC",
      paymentAccepted: "Pix, Cartão de crédito, Cartão de débito",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Mal. Castelo Branco, 1258 - Centro",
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
          opens: "17:30",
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
        name: "Cardápio Oficial Big Food Truck",
        hasMenuSection: [
          {
            "@type": "MenuSection",
            name: "Lanches",
            hasMenuItem: [
              {
                "@type": "MenuItem",
                name: "X-Salada",
                offers: { "@type": "Offer", price: "22.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Bacon",
                offers: { "@type": "Offer", price: "35.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Calabresa",
                offers: { "@type": "Offer", price: "35.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Egg",
                offers: { "@type": "Offer", price: "25.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Filé Acebolado",
                offers: { "@type": "Offer", price: "40.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Calabacon",
                offers: { "@type": "Offer", price: "40.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Super Frango",
                offers: { "@type": "Offer", price: "40.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Tudo",
                offers: { "@type": "Offer", price: "50.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Coração",
                offers: { "@type": "Offer", price: "35.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Especial da Casa",
                offers: { "@type": "Offer", price: "50.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Frango",
                offers: { "@type": "Offer", price: "35.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "X-Burguer",
                offers: { "@type": "Offer", price: "17.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "Bauru",
                offers: { "@type": "Offer", price: "12.00", priceCurrency: "BRL" },
              },
              {
                "@type": "MenuItem",
                name: "Hot Dog",
                offers: { "@type": "Offer", price: "22.00", priceCurrency: "BRL" },
              },
            ],
          },
          {
            "@type": "MenuSection",
            name: "Porções",
            hasMenuItem: [
              { "@type": "MenuItem", name: "Batata Frita (P, M, G)" },
              {
                "@type": "MenuItem",
                name: "Batata Frita c/ Cheddar, Bacon e Queijo (P, M, G)",
              },
              { "@type": "MenuItem", name: "Porção Mista GG" },
              { "@type": "MenuItem", name: "Petisco Misto GG" },
              { "@type": "MenuItem", name: "Filé de Tilápia" },
              { "@type": "MenuItem", name: "Queijo Frito" },
            ],
          },
          {
            "@type": "MenuSection",
            name: "Bebidas",
            hasMenuItem: [
              { "@type": "MenuItem", name: "Chopp (apenas no local)" },
              { "@type": "MenuItem", name: "Refrigerantes" },
              { "@type": "MenuItem", name: "Outras Bebidas" },
            ],
          },
        ],
      },
    },
  ],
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
      <body className="min-h-screen bg-[#0D0C0B] text-[#F7F3EA] antialiased">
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
