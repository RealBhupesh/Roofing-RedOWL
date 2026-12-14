import { Clarity } from "@/components/home/clarity";
import { Coverage } from "@/components/home/coverage";
import { FaqSection } from "@/components/home/faq";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { RoofAnatomy } from "@/components/home/roof-anatomy";
import { ServicesGrid } from "@/components/home/services-grid";
import { FinalCta } from "@/components/shared/final-cta";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: siteConfig.tagline.replace(/\.$/, ""),
  description: "See how a straightforward inspection, clear options and careful workmanship can make a roof repair or replacement easier to plan.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clarity />
      <ServicesGrid />
      <RoofAnatomy />
      <FeaturedProjects />
      <Process />
      <Coverage />
      <FaqSection />
      <FinalCta />
    </>
  );
}
