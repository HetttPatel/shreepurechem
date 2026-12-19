import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/config/site";
import { catalog } from "@/services/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/products", "/contact", "/enquiry"];
  const categories = catalog.categories().map((c) => `/products/${c.slug}`);
  return [...pages, ...categories].map((path) => ({ url: absoluteUrl(path) }));
}
