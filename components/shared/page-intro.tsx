import type { ReactNode } from "react";

export function PageIntro({ title, children, breadcrumb, wide = false }: { title: string; children?: ReactNode; breadcrumb?: ReactNode; wide?: boolean }) {
  return (
    <div className="shell pt-6 pb-14 lg:pt-8 lg:pb-20">
      {breadcrumb}
      <div className="mt-6 grid gap-x-16 gap-y-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
        <h1 className={`display text-balance ${wide ? "lg:col-span-12" : "lg:col-span-8"}`}>{title}</h1>
        {children && <div className={wide ? "lg:col-span-6" : "lg:col-span-4 lg:pb-2"}>{children}</div>}
      </div>
    </div>
  );
}
