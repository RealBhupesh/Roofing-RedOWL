import type { Metadata } from "next";
import { isDemo, siteConfig } from "@/config/site";

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${siteConfig.businessName}${isDemo ? " (website concept)" : ""}`;
  return {
    title: { absolute: fullTitle },
    description,
    ...(isDemo ? { robots: { index: false, follow: false } } : { alternates: { canonical: path } }),
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: siteConfig.locale.replace("-", "_"),
      siteName: siteConfig.businessName,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${siteConfig.businessName}: a website concept by ${siteConfig.agency.name}` }],
    },
    twitter: { card: "summary_large_image" },
  };
}
