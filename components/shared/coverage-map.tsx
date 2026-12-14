import Image from "next/image";

/** Invented places. Labelled as such wherever the map appears. */
const places = [
  { name: "Alder Hollow", x: 17, y: 16 },
  { name: "Cedar Notch", x: 53, y: 41 },
  { name: "Millrace", x: 37, y: 63 },
  { name: "Stonefield", x: 77, y: 30 },
  { name: "Wren Point", x: 66, y: 79 },
];

export function CoverageMap() {
  return (
    <figure>
      <div className="relative overflow-clip rounded-2xl bg-[#ebe9e0] shadow-card">
        <Image src="/images/brand/coverage.svg" alt="Illustrated contour map with five invented towns: Alder Hollow, Cedar Notch, Millrace, Stonefield and Wren Point" width={1200} height={820} unoptimized className="h-auto w-full" />
        {places.map((p) => (
          <span key={p.name} aria-hidden="true" className={`absolute flex -translate-y-1/2 items-center gap-2 text-sm leading-none font-[550] sm:text-base ${p.x > 60 ? "flex-row-reverse" : ""}`} style={{ top: `${p.y}%`, ...(p.x > 60 ? { right: `${100 - p.x}%` } : { left: `${p.x}%` }) }}>
            <span className="size-2.5 rounded-full bg-rust ring-4 ring-[#ebe9e0]" />
            <span className="bg-[#ebe9e0] px-1 py-1">{p.name}</span>
          </span>
        ))}
      </div>
      <figcaption className="small mt-3 text-moss">Example only. These towns are invented and no area is served.</figcaption>
    </figure>
  );
}
