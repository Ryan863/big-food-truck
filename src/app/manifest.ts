import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Big Food Truck — Lanches e Porções em Pinheiro Preto",
    short_name: "Big Food Truck",
    description:
      "Lanches na chapa, porções P, M, G e GG e bebidas na Praça Municipal de Pinheiro Preto - SC.",
    start_url: "/",
    display: "standalone",
    background_color: "#0D0C0B",
    theme_color: "#F2B035",
    lang: "pt-BR",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
