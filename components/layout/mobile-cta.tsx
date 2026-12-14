"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/shared/button";

/** `phone` is passed only in production, once a verified number exists. */
export function MobileCta({ cta, phone }: { cta: { label: string; href: string }; phone?: string }) {
  const pathname = usePathname();
  if (pathname === "/estimate") return null;
  return (
    <>
      <div className="h-20 bg-night lg:hidden" aria-hidden="true" />
      <div data-mobile-cta className="mobile-cta fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-forest/10 bg-limestone/85 backdrop-blur-xl px-(--gutter) pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <ButtonLink href={cta.href} className="min-h-12! flex-1">{cta.label}</ButtonLink>
        {phone && (
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-12 items-center rounded-lg border border-forest px-5 font-[550]">Call</a>
        )}
      </div>
    </>
  );
}
