import type { MetadataRoute } from "next";
import { SITE_URL, TOOLS } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    ...TOOLS.map((tool) => ({
      path: tool.href,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...["/about", "/contact", "/privacy", "/terms"].map((path) => ({
      path,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ] as const;

  return entries.map(({ path, changeFrequency, priority }) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
