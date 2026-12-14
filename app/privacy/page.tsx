import { Breadcrumb } from "@/components/shared/breadcrumb";
import { PageIntro } from "@/components/shared/page-intro";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy", description: "What this demonstration does with the details you type: nothing leaves your browser.", path: "/privacy" });

const sections = [
  { title: "What you type into the form", text: ["The estimate form runs entirely in your browser. When you press submit, the page checks your answers and shows a confirmation. Nothing is sent to a server, a contractor or an inbox.", "Your answers are held in the page’s memory only while it’s open. They aren’t saved to your device, added to the web address or logged. Contact details are cleared as soon as the confirmation appears."] },
  { title: "Cookies, analytics and third parties", text: ["This site sets no cookies and uses no analytics, advertising or tracking. Fonts, images and scripts all come from the same place as the page itself."] },
  { title: "Server logs", text: ["Like any website, this one is delivered by a hosting provider. That provider may keep standard access logs, such as IP address, browser type and the page requested, under its own policy."] },
  { title: "If this became a real website", text: ["A contractor’s live site would need its own privacy notice, reviewed and approved by that business, describing what it collects, why, who receives it and how long it’s kept. This page isn’t a template for that."] },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Nothing you type leaves this page." breadcrumb={<Breadcrumb trail={[]} current="Privacy" />}>
        <p className="lede text-moss">This is a demonstration by {siteConfig.agency.name}. Here’s exactly how it handles information.</p>
      </PageIntro>
      <div className="shell pb-(--space-section)">
        {sections.map((s) => (
          <section key={s.title} className="grid gap-x-16 gap-y-3 border-t border-forest/25 py-8 lg:grid-cols-[1fr_1.7fr] lg:py-12">
            <h2 className="subhead max-w-[20ch]">{s.title}</h2>
            <div className="max-w-[64ch] space-y-4 text-moss">{s.text.map((t) => <p key={t}>{t}</p>)}</div>
          </section>
        ))}
      </div>
    </>
  );
}
