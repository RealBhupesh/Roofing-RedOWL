import { siteConfig } from "@/config/site";
import type { SiteConfig } from "@/config/schema";

/** Renders only what has been supplied. With nothing configured it renders nothing at all. */
export function ContactDetails({ contact = siteConfig.contact, className = "" }: { contact?: SiteConfig["contact"]; className?: string }) {
  const { phone, email, address } = contact;
  if (!phone && !email && !address) return null;
  return (
    <address className={`not-italic ${className}`}>
      {phone && <a className="text-link flex min-h-11 w-fit items-center" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>}
      {email && <a className="text-link flex min-h-11 w-fit items-center" href={`mailto:${email}`}>{email}</a>}
      {address && <p>{address}</p>}
    </address>
  );
}
