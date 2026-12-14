import { isDemo, siteConfig } from "@/config/site";

export function DemoBanner() {
  if (!isDemo) return null;
  return (
    <aside aria-label="Demonstration notice" className="on-dark bg-night text-white">
      <p className="shell py-2.5 text-center text-sm leading-snug text-balance">Website concept by {siteConfig.agency.name} · Fictional business · No real estimate requests</p>
    </aside>
  );
}
