"use client";

import Image from "next/image";
import { useState } from "react";
import { materials, pickable } from "@/content/materials";

const traits = [["Weight", "weight"], ["Upkeep", "upkeep"], ["Suits", "suits"]] as const;

export function MaterialPicker() {
  const [chosen, setChosen] = useState<(typeof pickable)[number]["id"]>("asphalt");
  const detail = pickable.find((m) => m.id === chosen)!;
  return (
    <div className="grid h-full content-end gap-6 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:items-end">
      <div className="relative -mb-2 aspect-[1.15] sm:-ml-6">
        <div className="absolute inset-[12%] rounded-full opacity-60 blur-3xl transition-colors duration-700" style={{ background: detail.glow }} />
        {pickable.map(({ id }) => (
          <Image key={id} src={materials[id].image.src} alt={id === chosen ? materials[id].image.alt : ""} aria-hidden={id !== chosen} width={1600} height={1391} sizes="(min-width: 60rem) 30vw, 88vw" quality={72} className="absolute inset-0 h-full w-full object-contain transition-[opacity,scale,translate] duration-500 ease-(--out) data-[on=false]:translate-y-3 data-[on=false]:scale-97 data-[on=false]:opacity-0" data-on={id === chosen} />
        ))}
      </div>
      <div className="relative">
        <fieldset>
          <legend className="sr-only">Roofing material</legend>
          <div className="grid gap-1 rounded-xl bg-white p-1.5 shadow-float">
            {pickable.map(({ id, swatch }) => (
              <label key={id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-[0.9375rem] transition-colors duration-200 hover:bg-[#f3f6f3] has-checked:bg-[#eaf0ec] has-checked:font-[550] has-focus-visible:outline-3 has-focus-visible:outline-rust">
                <input type="radio" name="material" value={id} checked={id === chosen} onChange={() => setChosen(id)} className="sr-only" />
                <span className="size-4.5 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/.12),inset_0_2px_3px_rgb(255_255_255/.35)]" style={{ background: swatch }} aria-hidden="true" />
                {materials[id].name}
              </label>
            ))}
          </div>
        </fieldset>
        <dl className="mt-5" aria-live="polite">
          {traits.map(([label, key]) => (
            <div key={key} className="flex justify-between gap-4 border-t border-forest/12 py-2 text-[0.9375rem]"><dt className="text-moss">{label}</dt><dd className="text-right font-[500]">{detail[key]}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}
