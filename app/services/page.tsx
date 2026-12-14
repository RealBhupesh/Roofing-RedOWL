import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { FinalCta } from "@/components/shared/final-cta";
import { PageIntro } from "@/components/shared/page-intro";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Roofing services", description: "Roof replacement, roof repair and storm damage inspection: what each one involves and when to ask about it.", path: "/services" });

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Three ways we look after a roof." breadcrumb={<Breadcrumb trail={[]} current="Services" />}>
        <p className="lede text-moss">Not sure which one you need? That’s normal. Start with whatever you’ve noticed and an inspection will narrow it down.</p>
      </PageIntro>
      <ul className="shell grid gap-20 pb-(--space-section) lg:gap-28">
        {services.map((service, i) => (
          <li key={service.slug} className="group relative grid items-end gap-x-14 gap-y-7 lg:grid-cols-12">
            <div className={`frame aspect-4/3 ${i % 2 ? "lg:order-2 lg:col-span-7 lg:col-start-6" : "lg:col-span-7"}`}>
              <Image src={service.image.src} alt={service.image.alt} width={service.image.width} height={service.image.height} sizes="(min-width: 60rem) 56vw, 94vw" quality={60} preload={i === 0} />
            </div>
            <div className={i % 2 ? "lg:order-1 lg:col-span-5 lg:col-start-1 lg:row-start-1" : "lg:col-span-5"}>
              <h2 className="heading">{service.title}</h2>
              <p className="lede mt-4 max-w-[36ch] text-moss">{service.summary}</p>
              <Link href={`/services/${service.slug}`} className="text-link mt-5 inline-flex min-h-11 items-center font-[550] after:absolute after:inset-0">{service.linkLabel}</Link>
            </div>
          </li>
        ))}
      </ul>
      <FinalCta />
    </>
  );
}
