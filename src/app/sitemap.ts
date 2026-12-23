import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/products/", priority: 0.9 },
    { path: "/about/", priority: 0.7 },
    { path: "/services/", priority: 0.9 },
    { path: "/export/", priority: 0.9 },
    { path: "/retailers/", priority: 0.8 },
    { path: "/corporate/", priority: 0.8 },
    { path: "/quote/", priority: 0.8 },
  ];
  return pages.map(({ path, priority }) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
