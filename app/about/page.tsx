import { Breadcrumb } from "@/components/shared/breadcrumb";
import { FinalCta } from "@/components/shared/final-cta";
import { PageIntro } from "@/components/shared/page-intro";
import { PitchedImage } from "@/components/shared/pitched-image";
import { isDemo, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About", description: "The thinking behind a calmer, clearer way to plan roofing work, and what is and isn’t real on this site.", path: "/about" });

const principles = [
  { title: "Explain before you sell", text: "People make better decisions when they can see the problem. Photos, plain words and a drawing beat a sales pitch." },
  { title: "Put it in writing", text: "The scope says what’s included, what isn’t and what could change. Nobody should have to remember a conversation." },
  { title: "Leave it as you found it", text: "Gardens covered, gutters cleared, nails collected. The work should show from the street, not in the flower beds." },
  { title: "Say when you can wait", text: "Sometimes the honest answer is that the roof has years left. That’s a good visit too." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title="A roof is a promise to the rooms below." breadcrumb={<Breadcrumb trail={[]} current="About" />} wide>
        <p className="lede max-w-[46ch] text-moss">A new roof is a rare purchase, and often one made under pressure. We think it should feel less like an emergency and more like a plan.</p>
      </PageIntro>
      <PitchedImage image={{ src: "/images/brand/porch.webp", alt: "Gray clapboard house with a deep front porch in soft morning light", width: 2400, height: 1600 }} position="50% 40%" />
      <section className="section" aria-labelledby="principles">
        <div className="shell">
          <h2 id="principles" className="heading max-w-[14ch]">How the work should feel.</h2>
          <dl className="mt-12 border-t border-forest/25">
            {principles.map((p) => (
              <div key={p.title} className="grid gap-x-16 gap-y-2 border-b border-forest/25 py-7 lg:grid-cols-[1fr_1.2fr] lg:py-10">
                <dt className="text-[clamp(1.5rem,2.4vw,2.125rem)] leading-tight tracking-[-0.03em]">{p.title}</dt>
                <dd className="lede max-w-[48ch] text-moss">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {isDemo && (
        <section className="section bg-white" aria-labelledby="real">
          <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.2fr]">
            <h2 id="real" className="heading max-w-[12ch]">What’s real here, and what isn’t.</h2>
            <div className="space-y-5 text-moss">
              <p><strong className="font-[550] text-ink">{siteConfig.businessName} doesn’t exist.</strong> It has no owner, crew, history, license or customers. {siteConfig.agency.name} made it up to show what a roofing website can do.</p>
              <p><strong className="font-[550] text-ink">The projects are examples.</strong> The photographs are licensed stock and the project details were written for this site. Every one is labeled.</p>
              <p><strong className="font-[550] text-ink">The roofing guidance is general.</strong> It describes how this kind of work commonly goes. It isn’t advice about your house.</p>
              <p><strong className="font-[550] text-ink">The form is a simulation.</strong> You can complete it with sample details. Nothing is sent or stored.</p>
            </div>
          </div>
        </section>
      )}
      <FinalCta />
    </>
  );
}
