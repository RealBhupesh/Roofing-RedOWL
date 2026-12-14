"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { label: string; href: string };

/** Items arrive as props so the configuration and its validator stay on the server. */
export function NavLinks({ items }: { items: readonly NavItem[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-x-8">
      {items.map(({ label, href }) => {
        const current = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link href={href} aria-current={current ? "page" : undefined} className="inline-flex min-h-11 items-center whitespace-nowrap text-base underline-offset-[0.4em] hover:underline aria-[current=page]:underline aria-[current=page]:decoration-rust aria-[current=page]:decoration-2">
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
