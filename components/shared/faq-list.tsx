import type { Faq } from "@/content/faqs";

/** Native details/summary: keyboard and screen reader behaviour comes from the browser. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq border-t border-forest/25">
      {items.map((item) => (
        <details key={item.id} id={`faq-${item.id}`} className="border-b border-forest/25">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5 hover:text-rust">
            <span className="subhead font-[450]">{item.question}</span>
            <svg className="mark size-5 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M10 2v16M2 10h16" /></svg>
          </summary>
          <p className="max-w-[62ch] pb-7 text-moss">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
