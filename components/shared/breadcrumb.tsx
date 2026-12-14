import Link from "next/link";

export function Breadcrumb({ trail, current }: { trail: { label: string; href: string }[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="small text-moss">
      <ol className="flex flex-wrap items-center gap-x-2">
        {[{ label: "Home", href: "/" }, ...trail].map((item) => (
          <li key={item.href} className="flex items-center gap-x-2">
            <Link href={item.href} className="text-link inline-flex min-h-11 items-center hover:text-ink">{item.label}</Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="text-ink">{current}</li>
      </ol>
    </nav>
  );
}
