import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Public routes. Add future pages (about, services, …) here. */
const routes = ["/", "/pricing"];

/** Sitemaps need absolute URLs, so this stays empty until NEXT_PUBLIC_SITE_URL is set. */
export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = siteConfig;
  if (!url) return [];
  return routes.map((path) => ({ url: `${url}${path === "/" ? "" : path}` }));
}
