import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { services } from "@/content/services";

/** x and w are percentages of the row, so one straight roofline can run across all three pictures. */
const spans = [{ x: 0, w: 48 }, { x: 50, w: 27 }, { x: 79, w: 21 }];

export function ServicesGrid() {
  return (
    <section className="section" aria-labelledby="services-title">
      <div className="shell">
        <h2 id="services-title" className="title max-w-[14ch]">The right solution for the roof you have.</h2>
        <div className="roofline mt-12 lg:mt-4">
          <ul className="roofline-row max-lg:grid max-lg:gap-12">
            {services.map((service, i) => (
              <li key={service.slug} className="roofline-item group relative" style={{ "--x": spans[i].x, "--w": spans[i].w } as CSSProperties}>
                <div className="frame">
                  <Image src={service.image.src} alt={service.image.alt} width={service.image.width} height={service.image.height} sizes={`(min-width: 60rem) ${i === 0 ? 48 : 46}vw, 92vw`} quality={60} className={i === 2 ? "object-[66%_50%]" : i === 1 ? "object-[38%_50%]" : ""} />
                </div>
                <h3 className="subhead mt-5">{service.title}</h3>
                <p className="small mt-2 max-w-[44ch] text-moss">{service.summary}</p>
                <Link href={`/services/${service.slug}`} className="text-link mt-3 inline-flex min-h-11 items-center font-[550] after:absolute after:inset-0">{service.linkLabel}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
