import { EstimateForm } from "@/components/forms/estimate-form";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Request an estimate", description: "Try the two-step estimate request. It’s a demonstration, so nothing you enter is sent or stored.", path: "/estimate" });

const next = [
  { title: "Someone reads it", text: "A contractor would check the ZIP code and what you’ve described." },
  { title: "They arrange a look", text: "You’d agree on a time for an inspection, by email or phone." },
  { title: "You get it in writing", text: "A scope and a quote to read at your own pace." },
];

export default function EstimatePage() {
  return (
    <div className="shell pt-6 pb-(--space-section) lg:pt-8">
      <Breadcrumb trail={[]} current="Estimate" />
      <div className="mt-6 grid gap-x-20 gap-y-12 lg:mt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h1 className="title max-w-[10ch]">Request a free estimate.</h1>
            <p className="lede mt-5 max-w-[34ch] text-moss">Two short steps. Enough for a roofer to understand the job before they call.</p>
            <div className="mt-12 hidden lg:block">
              <h2 className="font-[550] [font-stretch:100%]">What would happen next</h2>
              <ol className="mt-3 border-t border-forest/25">
                {next.map((n) => (
                  <li key={n.title} className="border-b border-forest/25 py-4">
                    <h3 className="font-[500] [font-stretch:100%]">{n.title}</h3>
                    <p className="small text-moss">{n.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-float max-lg:-mx-2 sm:p-10 lg:col-span-7"><EstimateForm mode={siteConfig.mode} /></div>
      </div>
    </div>
  );
}
