import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

const routes = ["", "/about", "/leadership", "/events", "/gallery", "/news", "/constitution", "/membership", "/donate", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/news" || route === "/events" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
