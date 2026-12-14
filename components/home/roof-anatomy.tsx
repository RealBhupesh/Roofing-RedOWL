import Image from "next/image";
import type { CSSProperties } from "react";
import { roofLayers } from "@/content/materials";

/**
 * Five renders from one orthographic camera, so sliding a layer straight up is geometrically exact.
 * Scrolling lowers each layer into place (CSS scroll timelines, no JavaScript). Without support,
 * or with reduced motion, the drawing simply stays exploded.
 */
export function RoofAnatomy() {
  return (
    <section className="on-dark anatomy bg-night text-white" aria-labelledby="anatomy-title">
      <div className="anatomy-pin night">
        <div className="shell grid gap-x-16 gap-y-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:py-6">
          <div>
            <h2 id="anatomy-title" className="heading max-w-[13ch]">Shingles are only the part you see.</h2>
            <ol className="mt-8 flex flex-col-reverse" reversed>
              {roofLayers.map((layer, i) => (
                <li key={layer.id} className="anatomy-layer border-t border-white/35 py-3.5" style={{ "--i": i } as CSSProperties}>
                  <h3 className="font-[550] leading-snug [font-stretch:100%]">{layer.name}</h3>
                  <p className="small mt-0.5 max-w-[46ch]">{layer.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="anatomy-stage" role="img" aria-label="Cutaway drawing of a roof: wood deck, ice and water shield, underlayment, shingles and ridge cap, stacked in that order">
            {roofLayers.map((layer, i) => (
              <Image key={layer.id} src={`/images/anatomy/${layer.id}.webp`} alt="" width={1600} height={1230} sizes="(min-width: 60rem) 46vw, 92vw" quality={72} style={{ "--i": i } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
