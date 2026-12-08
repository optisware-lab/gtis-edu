import type { MetadataRoute } from "next";
import { departments, getNews, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/about", priority: 0.8, freq: "monthly" },
    { path: "/academics", priority: 0.9, freq: "monthly" },
    { path: "/admissions", priority: 0.95, freq: "monthly" },
    { path: "/student-life", priority: 0.7, freq: "monthly" },
    { path: "/gallery", priority: 0.6, freq: "monthly" },
    { path: "/news", priority: 0.7, freq: "weekly" },
    { path: "/contact", priority: 0.8, freq: "yearly" },
    { path: "/privacy", priority: 0.2, freq: "yearly" },
  ];

  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p.path}`, lastModified: now, changeFrequency: p.freq, priority: p.priority })),
    ...departments.map((d) => ({
      url: `${siteUrl}/academics/${d.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getNews().map((n) => ({
      url: `${siteUrl}/news/${n.slug}`,
      lastModified: new Date(n.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
