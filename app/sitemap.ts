import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

const routes = ["", "/about", "/speakers", "/program", "/register"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8
  }));
}
