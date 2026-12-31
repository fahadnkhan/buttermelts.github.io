import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/menu", "/story", "/order"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
