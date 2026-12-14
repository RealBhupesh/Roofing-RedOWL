import Link from "next/link";
import { ContactDetails } from "@/components/layout/contact-details";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { ButtonLink } from "@/components/shared/button";
import { PageIntro } from "@/components/shared/page-intro";
import { isDemo, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Contact", description: "How to get in touch, and what happens when you try it in this demonstration.", path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <PageIntro title="The quickest way in is the estimate form." breadcrumb={<Breadcrumb trail={[]} current="Contact" />} wide>
        <p className="lede max-w-[46ch] text-moss">It asks for the few things a roofer needs to give you a useful first answer: the property, the problem and how soon you’d like it looked at.</p>
        <ButtonLink href={siteConfig.primaryCta.href} className="mt-8">{siteConfig.primaryCta.label}</ButtonLink>
        <ContactDetails className="mt-8" />
      </PageIntro>
      <section className="section bg-white" aria-labelledby="notes">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-3">
          <h2 id="notes" className="sr-only">Before you get in touch</h2>
          {isDemo && (
            <div>
              <h3 className="subhead">This is a demonstration</h3>
              <p className="mt-2 text-moss">No contractor is connected to this site, so there’s no phone number or address to show. A real client’s verified details would appear here.</p>
            </div>
          )}
          <div>
            <h3 className="subhead">If it can’t wait</h3>
            <p className="mt-2 text-moss">If anyone is in danger, call 911. For active leaks or structural damage, contact a qualified professional near you.</p>
          </div>
          <div>
            <h3 className="subhead">Like the website?</h3>
            <p className="mt-2 text-moss">It was designed by <a href={siteConfig.agency.url} className="text-link text-ink">{siteConfig.agency.name}</a>. You can also read <Link href="/about" className="text-link text-ink">what’s real here and what isn’t</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
