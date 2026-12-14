import { ButtonLink } from "@/components/shared/button";
import { CoverageMap } from "@/components/shared/coverage-map";

export function Coverage() {
  return (
    <section className="section" aria-labelledby="coverage-title">
      <div className="shell grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1.35fr_1fr]">
        <div className="max-lg:order-2"><CoverageMap /></div>
        <div>
          <h2 id="coverage-title" className="heading max-w-[12ch]">Roofs are local. So is the answer.</h2>
          <p className="mt-5 max-w-[42ch] text-moss">Whether a contractor can take on a job depends on where the property is. Start with a ZIP code and they can confirm before anyone makes a trip.</p>
          <ButtonLink href="/estimate?from=service-area" tone="outline" className="mt-8">Check service availability</ButtonLink>
        </div>
      </div>
    </section>
  );
}
