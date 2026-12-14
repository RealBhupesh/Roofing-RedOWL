/** Marks an invented document or number as an example. */
export function SampleTag({ children = "Sample" }: { children?: string }) {
  return <span className="rounded-full bg-[#eef2ee] px-2.5 py-0.5 text-[0.8125rem] font-[500] leading-5 text-moss">{children}</span>;
}
