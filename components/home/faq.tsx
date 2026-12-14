import { faqs } from "@/content/faqs";
import { FaqList } from "@/components/shared/faq-list";

export function FaqSection({ items = faqs, heading = "Good questions to ask any roofer." }: { items?: typeof faqs; heading?: string }) {
  return (
    <section className="section pt-0!" aria-labelledby="faq-title">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <h2 id="faq-title" className="heading max-w-[12ch]">{heading}</h2>
        <FaqList items={items} />
      </div>
    </section>
  );
}
