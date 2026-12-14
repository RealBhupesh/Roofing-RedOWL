import { parseSiteConfig } from "./schema";

/**
 * Everything that identifies the business lives here. Services, projects and FAQs are in /content.
 * Demo is the default; any other NEXT_PUBLIC_SITE_MODE value must satisfy config/schema.ts.
 */
export const siteConfig = parseSiteConfig({
  mode: process.env.NEXT_PUBLIC_SITE_MODE || "demo",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  businessName: "RedOwl Roofing",
  wordmark: { name: "RedOwl", descriptor: "Roofing" },
  tagline: "A stronger roof. A more confident home.",
  primaryCta: { label: "Request a Free Estimate", href: "/estimate" },
  trade: "roofing",
  locale: "en-US",
  serviceAreas: [],
  contact: {},
  verifiedCredentials: [],
  socialLinks: [],
  brand: { primary: "#17382F", accent: "#A74A2E", background: "#FCFBF9" },
  agency: { name: "RedOwl Studio", url: "https://redowl.studio" },
});

export const isDemo = siteConfig.mode === "demo";

export const navigation = [
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
] as const;
