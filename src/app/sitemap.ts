import type { MetadataRoute } from "next";
import { SITE_URL, TOOLS } from "@/lib/site";
import { blogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: {
    path: string;
    changeFrequency: "weekly" | "monthly" | "yearly";
    priority: number;
    lastModified?: Date;
  }[] = [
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
    { path: "/blog", changeFrequency: "weekly" as const, priority: 0.7 },
    ...blogPosts.map((post) => ({
      path: `/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      lastModified: new Date(post.date),
    })),
  ];

  return entries.map(({ path, changeFrequency, priority, lastModified }) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: lastModified ?? new Date(),
    changeFrequency,
    priority,
  }));
}
