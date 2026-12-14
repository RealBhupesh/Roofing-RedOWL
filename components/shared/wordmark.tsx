import { siteConfig } from "@/config/site";

/** An owl looking out from under a gable: the roof is its brow. A concept mark, not a registered one. */
export function RoofMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 34" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <path d="M1.5 16.5 20 4l18.5 12.5" strokeWidth="4.2" />
      <circle cx="12.6" cy="23.5" r="6" strokeWidth="3.6" />
      <circle cx="27.4" cy="23.5" r="6" strokeWidth="3.6" />
      <path d="m17.3 28.5 2.7 5 2.7-5z" fill="currentColor" />
    </svg>
  );
}

export function Wordmark() {
  const { name, descriptor } = siteConfig.wordmark;
  return (
    <span className="flex items-center gap-3">
      <RoofMark className="h-7 w-auto shrink-0" />
      <span className="text-[1.1875rem] font-[600] leading-none tracking-[-0.03em] [font-stretch:104%]">
        {name} <span className="font-[400] opacity-75">{descriptor}</span>
      </span>
    </span>
  );
}
