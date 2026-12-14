import Image from "next/image";
import { isDemo, siteConfig } from "@/config/site";
import { ButtonLink } from "./button";

export function FinalCta({ heading = "Ready to talk about your roof?", text = "Tell us about the property and what you’ve noticed. It takes two short steps.", label = siteConfig.primaryCta.label, href = siteConfig.primaryCta.href }: { heading?: string; text?: string; label?: string; href?: string }) {
  return (
    <section className="on-dark relative isolate flex min-h-[36rem] overflow-clip bg-night text-white lg:min-h-[min(52vw,50rem)]" aria-labelledby="final-cta">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[26rem] lg:top-0 lg:h-auto">
        <Image src="/images/brand/storm-gable.webp" alt="" fill sizes="(min-width: 60rem) 100vw, 42rem" quality={60} className="object-cover object-[66%_100%]" />
      </div>
      <div className="absolute inset-0 -z-10 max-lg:top-auto max-lg:h-[26.1rem] bg-linear-to-b from-night from-5% to-transparent to-55% lg:bg-linear-to-r lg:from-night/85 lg:from-0% lg:via-night/25 lg:to-100%" />
      <div className="shell pt-20 pb-80 lg:py-28">
        <h2 id="final-cta" className="title max-w-[11ch]">{heading}</h2>
        <p className="lede mt-6 max-w-[34ch]">{text}</p>
        <ButtonLink href={href} className="mt-9">{label}</ButtonLink>
        {isDemo && <p className="small mt-4 max-w-[40ch] text-white">Demonstration only. Nothing you enter is sent.</p>}
      </div>
    </section>
  );
}
