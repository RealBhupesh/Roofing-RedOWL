import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Play } from "@/components/shared/play";
import { SampleTag } from "@/components/shared/sample-tag";
import { MaterialPicker } from "./material-picker";
import { PitchStudy } from "./pitch-study";

const n = (value: number) => ({ "--n": value }) as CSSProperties;

const scope = [
  "Remove the old shingles down to the deck",
  "Replace damaged decking, priced per sheet",
  "Lay ice and water shield along the eaves",
  "Fit new flashing at the chimney",
  "Clean up daily and sweep for nails",
];

const updates = [
  { when: "Thursday", title: "Final walkthrough", text: "Every slope checked together, from the ground and the ladder." },
  { when: "Wednesday", title: "Flashing finished", text: "New metal at the chimney. Here’s a photo.", photo: true },
  { when: "Tuesday", title: "Old roof is off", text: "The deck is sound, so nothing is added to the price." },
];

function Card({ title, text, className = "", children }: { title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <li className={`card flex flex-col ${className}`}>
      <div className="relative p-6 sm:p-8 sm:pb-6">
        <h3 className="text-[1.375rem] leading-tight font-[450] tracking-[-0.025em] sm:text-2xl">{title}</h3>
        <p className="mt-2 max-w-[42ch] text-moss">{text}</p>
      </div>
      <div className="relative grow content-center px-6 pb-6 sm:px-8 sm:pb-8">{children}</div>
    </li>
  );
}

/** What working with a good roofer feels like, shown as things you can read, drag and compare. */
export function Clarity() {
  return (
    <section className="section" aria-labelledby="clarity-title">
      <div className="shell">
        <h2 id="clarity-title" className="title max-w-[17ch]">Know what’s happening to your roof.</h2>
        <ul className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <Card title="Clear project scope" text="What comes off, what goes on and what happens if there’s a surprise underneath." className="lit lit-a lg:col-span-5">
            <Play className="relative mx-auto max-w-[26rem] lg:mt-2">
              <div className="absolute inset-x-5 -top-3 h-20 rounded-xl bg-white/60 shadow-card" aria-hidden="true" />
              <div className="relative rounded-xl bg-white p-5 shadow-float sm:p-6">
                <div className="flex items-center justify-between"><p className="font-[550] tracking-[-0.01em]">Scope of work</p><SampleTag /></div>
                <ul className="mt-4">
                  {scope.map((line, i) => (
                    <li key={line} className="step flex gap-3 border-t border-line py-3 text-[0.9375rem] leading-snug" style={n(i)}>
                      <svg viewBox="0 0 20 20" className="mt-px size-4.5 shrink-0" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#17382f" /><path className="tick" style={n(i)} d="m5.8 10.3 2.9 2.9 5.6-6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1" /></svg>
                      {line}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between border-t border-line pt-4 text-[0.9375rem]"><span className="text-moss">Agreed in writing</span><span className="font-[550]">Before work starts</span></div>
              </div>
            </Play>
          </Card>
          <Card title="Straightforward estimate process" text="A steeper roof is a bigger roof. Drag the pitch to see why two similar houses get different quotes." className="lit lit-b lg:col-span-7"><PitchStudy /></Card>
          <Card title="Material options explained" text="Four common roofs, side by side, without the sales talk." className="lg:col-span-7"><MaterialPicker /></Card>
          <Card title="Project updates from start to finish" text="You hear how it’s going before you have to ask." className="lit lit-c lg:col-span-5">
            <Play className="mx-auto grid max-w-[26rem] gap-3">
              {updates.map((u, i) => (
                <div key={u.title} className="step flex items-start gap-4 rounded-xl bg-white p-4 shadow-float sm:p-5" style={n(updates.length - 1 - i)}>
                  <div className="grow leading-snug">
                    <p className="flex justify-between gap-4 text-[0.9375rem]"><span className="font-[550]">{u.title}</span><span className="text-sm text-moss">{u.when}</span></p>
                    <p className="mt-1 text-[0.9375rem] text-moss">{u.text}</p>
                  </div>
                  {u.photo && <Image src="/images/projects/shingle-style-house-detail.webp" alt="" width={1600} height={1200} sizes="64px" quality={60} className="size-14 shrink-0 rounded-lg object-cover" />}
                </div>
              ))}
              <p className="step justify-self-center" style={n(3)}><SampleTag>Sample updates</SampleTag></p>
            </Play>
          </Card>
        </ul>
      </div>
    </section>
  );
}
