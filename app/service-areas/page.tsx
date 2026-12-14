import { Breadcrumb } from "@/components/shared/breadcrumb";
import { ButtonLink } from "@/components/shared/button";
import { CoverageMap } from "@/components/shared/coverage-map";
import { FinalCta } from "@/components/shared/final-cta";
import { PageIntro } from "@/components/shared/page-intro";
import { isDemo, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Service areas", description: "How to check whether a property is within reach, shown with an invented example map.", path: "/service-areas" });

const checks = [
  { title: "Share the ZIP code", text: "It’s the quickest way to see whether the property is in range." },
  { title: "Mention anything unusual", text: "Long private roads, islands, gated communities and very steep sites can affect access." },
  { title: "Get a clear yes or no", text: "A contractor would confirm before booking a visit, so you’re never left wondering." },
];

export default function ServiceAreasPage() {
  return (
    <>
      <PageIntro title="Close enough to come and look." breadcrumb={<Breadcrumb trail={[]} current="Service Areas" />}>
        <p className="lede text-moss">Good roofing depends on being able to visit, return and follow up. That’s why location is one of the first questions.</p>
      </PageIntro>
      <div className="shell">
        {siteConfig.serviceAreas.length > 0 ? <ul className="subhead columns-2 gap-8 lg:columns-4">{siteConfig.serviceAreas.map((a) => <li key={a} className="py-2">{a}</li>)}</ul> : <CoverageMap />}
      </div>
      <section className="section" aria-labelledby="check">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 id="check" className="heading max-w-[12ch]">How to check your address.</h2>
            <ButtonLink href="/estimate?from=service-area" className="mt-8">Check service availability</ButtonLink>
          </div>
          <div>
            <ol className="border-t border-forest/25">
              {checks.map((c) => (
                <li key={c.title} className="border-b border-forest/25 py-6">
                  <h3 className="subhead">{c.title}</h3>
                  <p className="mt-1.5 max-w-[56ch] text-moss">{c.text}</p>
                </li>
              ))}
            </ol>
            {isDemo && <p className="small mt-6 max-w-[60ch] text-moss">This is example content. A contractor’s verified coverage would replace the map and the town names.</p>}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
