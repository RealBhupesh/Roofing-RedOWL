import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button } from "@/components/shared/button";
import { labelFor, propertyOptions, serviceOptions, timeframeOptions, type EstimateRequest } from "@/lib/estimate-schema";

/** Project answers only. Contact details are never passed in here. */
export type EstimateSummary = Pick<EstimateRequest, "service" | "property" | "zip" | "timeframe">;

export function EstimateConfirmation({ summary, onReset }: { summary: EstimateSummary; onReset: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const rows = [
    ["Service", labelFor(serviceOptions, summary.service)],
    ["Property", labelFor(propertyOptions, summary.property)],
    ["ZIP code", summary.zip],
    ["Timeframe", labelFor(timeframeOptions, summary.timeframe)],
  ];
  return (
    <div>
      <h2 ref={heading} tabIndex={-1} className="heading outline-none">Demo request complete. No information was sent to a contractor.</h2>
      <p className="mt-4 max-w-[52ch] text-moss">On a live site, this is where a homeowner would read what happens next. The contact details you entered have been cleared.</p>
      <h3 className="mt-9 font-[550] [font-stretch:100%]">Sample request</h3>
      <dl className="mt-3 border-t border-forest/25">
        {rows.map(([term, value]) => (
          <div key={term} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-forest/25 py-3.5">
            <dt className="text-moss">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
        <Button onClick={onReset}>Start another request</Button>
        <Link href="/" className="text-link inline-flex min-h-11 items-center font-[550]">Return home</Link>
      </div>
    </div>
  );
}
