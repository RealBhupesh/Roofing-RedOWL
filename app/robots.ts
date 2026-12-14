import type { MetadataRoute } from "next";
import { isDemo, siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  if (isDemo) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteConfig.siteUrl}/sitemap.xml` };
}
