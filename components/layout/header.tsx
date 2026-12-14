import Link from "next/link";
import { navigation, siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/shared/button";
import { Wordmark } from "@/components/shared/wordmark";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";

export function Header() {
  return (
    <header className="site-header sticky top-0 z-40">
      <div className="shell flex h-(--header) items-center justify-between gap-6">
        <Link href="/" aria-label={`${siteConfig.businessName}, home`} className="inline-flex min-h-11 items-center text-forest"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <NavLinks items={navigation} />
          <ButtonLink href={siteConfig.primaryCta.href} tone="dark" className="min-h-11! px-4.5! whitespace-nowrap">{siteConfig.primaryCta.label}</ButtonLink>
        </nav>
        <MobileNav items={[...navigation, { label: "Contact", href: "/contact" }]} cta={siteConfig.primaryCta} businessName={siteConfig.businessName} wordmark={<Wordmark />} />
      </div>
    </header>
  );
}
