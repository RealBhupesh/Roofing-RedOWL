import Image from "next/image";
import Link from "next/link";
import { HeroReport } from "./hero-report";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/shared/button";
import { LightField } from "@/components/shared/light-field";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <LightField />
      <div className="shell relative z-10 pt-8 pb-10 xl:pt-[4.6vw] xl:pb-0">
        <h1 id="hero-title" className="display">
          A stronger roof. <br />A more confident <br className="hidden sm:block" />home.
        </h1>
        <p className="lede mt-6 max-w-[36ch] text-moss xl:mt-[2.8vw] xl:max-w-[min(25.5rem,31vw)]">
          From repairs to complete roof replacements, see how a straightforward inspection, clear options and careful workmanship can make your next roofing project easier to plan.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 xl:mt-[2.2vw]">
          <ButtonLink href={siteConfig.primaryCta.href}>{siteConfig.primaryCta.label}</ButtonLink>
          <Link href="/projects" className="text-link inline-flex min-h-11 items-center font-[550]">Explore Our Work</Link>
        </div>
      </div>
      <div className="hero-house">
        <Image src="/images/hero/gable.webp" alt="Gable end of a house with dark shingles, its eaves lit orange by low evening sun" width={3200} height={2400} sizes="(min-width: 80rem) 120vw, (min-width: 48rem) 130vw, 175vw" quality={60} preload fetchPriority="high" />
      </div>
      <HeroReport />
    </section>
  );
}
