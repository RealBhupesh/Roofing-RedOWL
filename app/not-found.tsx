import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/shared/button";
import { navigation } from "@/config/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center py-20">
      <h1 className="display max-w-[12ch]">This page isn’t under our roof.</h1>
      <p className="lede mt-6 max-w-[42ch] text-moss">The address may have changed or been typed with a slip. These will get you back inside.</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
        <ButtonLink href="/">Return home</ButtonLink>
        {navigation.map((n) => <Link key={n.href} href={n.href} className="text-link inline-flex min-h-11 items-center">{n.label}</Link>)}
      </div>
    </section>
  );
}
