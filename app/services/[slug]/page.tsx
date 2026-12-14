import { notFound } from "next/navigation";
import { FaqSection } from "@/components/home/faq";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { ButtonLink } from "@/components/shared/button";
import { FinalCta } from "@/components/shared/final-cta";
import { MaterialStudy } from "@/components/shared/material-study";
import { PageIntro } from "@/components/shared/page-intro";
import { PitchedImage } from "@/components/shared/pitched-image";
import { getFaqs } from "@/content/faqs";
import type { MaterialId } from "@/content/materials";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  return service ? pageMetadata({ title: service.title, description: service.metaDescription, path: `/services/${slug}` }) : {};
}

const studies: MaterialId[] = ["asphalt", "metal", "cedar", "slate"];
const positions = { "roof-replacement": "50% 60%", "roof-repair": "50% 58%", "storm-damage": "50% 46%" };

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const estimateHref = `/estimate?service=${service.slug}`;
  const { considerations } = service;

  return (
    <>
      <PageIntro title={service.headline} breadcrumb={<Breadcrumb trail={[{ label: "Services", href: "/services" }]} current={service.title} />} wide>
        <p className="lede max-w-[46ch] text-moss">{service.intro}</p>
        <ButtonLink href={estimateHref} className="mt-8">{service.ctaLabel}</ButtonLink>
      </PageIntro>
      <PitchedImage image={service.image} position={positions[service.slug]} />

      {service.notice && (
        <section aria-label="Safety" className="border-b border-forest/25">
          <p className="shell py-8 lg:py-10"><span className="block max-w-[74ch] border-l-4 border-rust pl-6">{service.notice}</span></p>
        </section>
      )}

      <section className="section" aria-labelledby="reasons">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <h2 id="reasons" className="heading max-w-[12ch]">When it’s worth asking.</h2>
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {service.reasons.map((r) => (
              <div key={r.title}>
                <dt className="subhead font-[450]">{r.title}</dt>
                <dd className="mt-2 text-moss">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`section ${service.slug === "roof-replacement" ? "on-dark night text-white" : "bg-white"}`} aria-labelledby="considerations">
        <div className="shell">
          <h2 id="considerations" className="title max-w-[14ch]">{considerations.heading}</h2>
          {service.slug === "roof-replacement" ? (
            <ul className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:gap-x-20">
              {considerations.items.map((item, i) => (
                <li key={item.title} className={i % 2 ? "sm:mt-20" : ""}>
                  <MaterialStudy id={studies[i]} sizes="(min-width: 60rem) 40vw, 92vw" />
                  <h3 className="subhead mt-4">{item.title}</h3>
                  <p className="mt-2 max-w-[44ch] text-mist">{item.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <dl className="mt-12 border-t border-forest/25">
              {considerations.items.map((item) => (
                <div key={item.title} className="grid gap-x-16 gap-y-1 border-b border-forest/25 py-6 lg:grid-cols-[1fr_1.7fr] lg:py-8">
                  <dt className="subhead font-[450]">{item.title}</dt>
                  <dd className="max-w-[62ch] text-moss">{item.text}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="steps">
        <div className="shell">
          <h2 id="steps" className="heading max-w-[16ch]">How it would usually go.</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-rust pt-5">
                <span className="text-[2rem] leading-none tracking-[-0.04em] text-rust" aria-hidden="true">{i + 1}</span>
                <h3 className="subhead mt-4">{step.title}</h3>
                <p className="small mt-2 text-moss">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection items={getFaqs(service.faqIds)} heading="Related questions." />
      <FinalCta label={service.ctaLabel} href={estimateHref} />
    </>
  );
}
