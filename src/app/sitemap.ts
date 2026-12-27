import type { MetadataRoute } from "next";
import { shop } from "./shop";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: shop.url }];
}
