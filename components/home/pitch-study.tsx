"use client";

import { useEffect, useRef, useState } from "react";
import { FOOTPRINT, houseShapes, roofArea } from "@/lib/roof-geometry";

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** Drag the pitch: the same footprint needs more roof as it gets steeper. The area is real geometry. */
export function PitchStudy() {
  const [rise, setRise] = useState(6);
  const [drawn, setDrawn] = useState(6);
  const current = useRef(6);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = requestAnimationFrame(function ease() {
      const gap = rise - current.current;
      current.current = still || Math.abs(gap) < 0.01 ? rise : current.current + gap * 0.2;
      setDrawn(current.current);
      if (current.current !== rise) frame = requestAnimationFrame(ease);
    });
    return () => cancelAnimationFrame(frame);
  }, [rise]);

  const s = houseShapes(drawn);
  return (
    <div className="relative flex h-full flex-col justify-end">
      <svg viewBox="-250 -232 500 306" className="mx-auto w-full max-w-[34rem] overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="slope" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6a067" /><stop offset=".5" stopColor="#d9603a" /><stop offset="1" stopColor="#8f3620" /></linearGradient>
          <linearGradient id="gable" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf3" /><stop offset="1" stopColor="#f7dcc8" /></linearGradient>
          <linearGradient id="side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e7d3c5" /><stop offset="1" stopColor="#cdbdb2" /></linearGradient>
          <radialGradient id="ground"><stop offset="0" stopColor="#5b2717" stopOpacity=".34" /><stop offset="1" stopColor="#5b2717" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx="10" cy="10" rx="245" ry="78" fill="url(#ground)" />
        <path d={s.back} fill="#7c2f1d" />
        <path d={s.side} fill="url(#side)" />
        <path d={s.gable} fill="url(#gable)" />
        <path d={s.door} fill="#17382f" />
        <path d={s.windows} fill="#2f4d43" stroke="#fffaf3" strokeWidth="3" />
        <path d={s.front} fill="url(#slope)" />
        <path d={s.courses} fill="none" stroke="#fff" strokeOpacity=".26" strokeWidth="1.2" />
        <path d={s.eave} fill="none" stroke="#6f2a19" strokeWidth="3" strokeLinecap="round" />
        <path d={s.rake} fill="none" stroke="#fff6ec" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <path d={s.stackSide} fill="#b98f7b" />
        <path d={s.stackFace} fill="#f0d6c5" />
        <path d={s.stackTop} fill="#5b2717" />
      </svg>
      <div className="relative mt-3 rounded-xl bg-white p-5 shadow-float">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="pitch" className="font-[500]">Roof pitch</label>
          <output htmlFor="pitch" className="font-[550]">{rise} in 12</output>
        </div>
        <input id="pitch" type="range" min="2" max="12" step="1" value={rise} onChange={(e) => setRise(Number(e.target.value))} aria-valuetext={`${rise} inches of rise for every 12 of run, ${number.format(roofArea(rise))} square feet of roof`} className="slider mt-2 w-full" style={{ "--fill": `${(rise - 2) * 10}%` } as React.CSSProperties} />
        <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-line pt-3.5">
          <span className="small text-moss">Roof to cover on a {number.format(FOOTPRINT)} sq ft footprint</span>
          <span className="text-[1.375rem] leading-none font-[450] tracking-[-0.03em] whitespace-nowrap">{number.format(roofArea(drawn))} sq ft</span>
        </div>
      </div>
    </div>
  );
}
