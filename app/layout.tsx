import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { CSSProperties } from "react";
import { DemoBanner } from "@/components/layout/demo-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileCta } from "@/components/layout/mobile-cta";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

const mona = localFont({
  src: "./fonts/MonaSans-latin.woff2",
  variable: "--font-mona",
  weight: "300 700",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  ...(siteConfig.siteUrl ? { metadataBase: new URL(siteConfig.siteUrl) } : {}),
  ...pageMetadata({ title: siteConfig.tagline, description: "A roofing contractor website concept.", path: "/" }),
};

export const viewport: Viewport = { themeColor: siteConfig.brand.primary };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { primary, accent, background } = siteConfig.brand;
  return (
    <html lang={siteConfig.locale} className={mona.variable} style={{ "--brand-primary": primary, "--brand-accent": accent, "--brand-background": background } as CSSProperties}>
      <body>
        <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-lg bg-forest px-5 py-3 font-[550] text-white focus:translate-y-0">Skip to main content</a>
        <DemoBanner />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <MobileCta cta={siteConfig.primaryCta} phone={siteConfig.mode === "production" ? siteConfig.contact.phone : undefined} />
      </body>
    </html>
  );
}
