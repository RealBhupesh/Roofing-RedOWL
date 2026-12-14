import Link from "next/link";
import { isDemo, navigation, siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { RoofMark } from "@/components/shared/wordmark";
import { ContactDetails } from "./contact-details";

const link = "inline-flex min-h-11 items-center hover:underline underline-offset-4 lg:min-h-9";

export function Footer() {
  const { verifiedCredentials, socialLinks, agency, businessName, wordmark } = siteConfig;
  return (
    <footer className="on-dark bg-night text-white">
      <div className="shell pt-20 pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-lg:col-span-2">
            <p className="heading flex flex-col gap-5">
              <RoofMark className="h-10 w-auto self-start text-copper" />
              {wordmark.name}
            </p>
            <ContactDetails className="mt-6" />
            {verifiedCredentials.length > 0 && <ul className="small mt-6 text-mist">{verifiedCredentials.map((c) => <li key={c.label}>{c.label}</li>)}</ul>}
          </div>
          <nav aria-label="Services">
            <h2 className="small font-[550] [font-stretch:100%]">Services</h2>
            <ul className="mt-3 text-mist">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.title}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="small font-[550] [font-stretch:100%]">Company</h2>
            <ul className="mt-3 text-mist">{navigation.slice(1).map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Get in touch">
            <h2 className="small font-[550] [font-stretch:100%]">Get in touch</h2>
            <ul className="mt-3 text-mist">
              <li><Link href="/estimate" className={link}>Request an estimate</Link></li>
              <li><Link href="/contact" className={link}>Contact</Link></li>
              <li><Link href="/privacy" className={link}>Privacy</Link></li>
              {socialLinks.map((s) => <li key={s.url}><a href={s.url} className={link}>{s.label}</a></li>)}
            </ul>
          </nav>
        </div>
        <div className="small mt-16 flex flex-col gap-4 border-t border-white/20 pt-6 text-mist lg:flex-row lg:justify-between">
          {isDemo ? (
            <p className="max-w-[70ch]">{businessName} is a fictional business. This site is a design demonstration: no contractor is connected and no requests are sent.</p>
          ) : (
            <p>{businessName}</p>
          )}
          <p className="shrink-0">Designed by <a href={agency.url} className="text-link text-white">{agency.name}</a></p>
        </div>
      </div>
    </footer>
  );
}
