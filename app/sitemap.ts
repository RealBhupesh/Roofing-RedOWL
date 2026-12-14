import type { MetadataRoute } from "next";
import { isDemo, navigation, siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

/** Empty in demo mode on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (isDemo) return [];
  const paths = ["/", ...navigation.map((n) => n.href), "/estimate", "/contact", "/privacy", ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteConfig.siteUrl).toString() }));
}
