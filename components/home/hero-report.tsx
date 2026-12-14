import { Play } from "@/components/shared/play";
import { SampleTag } from "@/components/shared/sample-tag";

const findings = [
  { part: "Shingles", note: "Worn on the south slope", status: "Replace", tone: "bg-[#fbe7dd] text-[#8a3419]" },
  { part: "Chimney flashing", note: "Sealant has pulled away", status: "Repair", tone: "bg-[#fdf0d2] text-[#714c06]" },
  { part: "Ventilation", note: "Clear from eaves to ridge", status: "Good", tone: "bg-[#dff0e6] text-[#1d5b41]" },
];

export function HeroReport() {
  return (
    <Play onLoad className="absolute right-[max(var(--gutter),calc((100vw-var(--shell))/2))] bottom-[5vw] z-10 hidden w-[23.5rem] xl:block">
      <div className="step rounded-xl bg-white p-5 shadow-float" style={{ "--n": 3 } as React.CSSProperties}>
        <div className="flex items-center justify-between">
          <p className="font-[550] tracking-[-0.01em]">Roof inspection</p>
          <SampleTag />
        </div>
        <ul className="mt-3">
          {findings.map((f, i) => (
            <li key={f.part} className="step flex items-center justify-between gap-4 border-t border-line py-3 last:pb-0" style={{ "--n": i + 5 } as React.CSSProperties}>
              <span className="leading-snug"><span className="block text-[0.9375rem] font-[500]">{f.part}</span><span className="text-sm text-moss">{f.note}</span></span>
              <span className={`rounded-full px-2.5 py-0.5 text-[0.8125rem] font-[550] leading-5 ${f.tone}`}>{f.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </Play>
  );
}
