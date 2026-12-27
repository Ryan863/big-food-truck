import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://big-food-truck.vercel.app",
      lastModified: "2026-12-27",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
