"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { ButtonLink } from "@/components/shared/button";
import type { NavItem } from "./nav-links";

/** A native modal dialog, so focus containment, Escape and inert background come from the browser. */
export function MobileNav({ items, cta, businessName, wordmark }: { items: readonly NavItem[]; cta: NavItem; businessName: string; wordmark: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = () => dialog.current?.close();

  useEffect(() => close(), [pathname]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 60rem)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <div className="lg:hidden">
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className="-mr-2.5 grid size-11 place-items-center rounded-lg">
        <Menu className="size-6" strokeWidth={1.6} aria-hidden="true" />
        <span className="sr-only">Open menu</span>
      </button>
      <dialog ref={dialog} aria-label="Menu" className="on-dark fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain night text-white">
        <div className="flex min-h-full flex-col px-(--gutter) pb-8">
          <div className="flex h-(--header) items-center justify-between">
            <Link href="/" onClick={close} aria-label={`${businessName}, home`} className="inline-flex min-h-11 items-center">{wordmark}</Link>
            <button type="button" onClick={close} className="-mr-2.5 grid size-11 place-items-center rounded-lg">
              <X className="size-6" strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8">
            <ul>
              {items.map(({ label, href }) => (
                <li key={href} className="border-b border-white/20">
                  <Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined} className="heading flex min-h-18 items-center py-3 aria-[current=page]:text-copper">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto pt-10">
            <ButtonLink href={cta.href} onClick={close} tone="light" className="w-full">{cta.label}</ButtonLink>
          </div>
        </div>
      </dialog>
    </div>
  );
}
