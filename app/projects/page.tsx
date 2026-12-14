import { Breadcrumb } from "@/components/shared/breadcrumb";
import { FinalCta } from "@/components/shared/final-cta";
import { PageIntro } from "@/components/shared/page-intro";
import { ProjectGallery } from "@/components/shared/project-gallery";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Our work", description: "Six illustrative roofing projects showing replacement, repair and storm damage work across different materials.", path: "/projects" });

export default function ProjectsPage() {
  return (
    <>
      <PageIntro title="Roofs worth looking up at." breadcrumb={<Breadcrumb trail={[]} current="Our Work" />}>
        <p className="lede text-moss">These are illustrative projects, made with licensed photographs to show how a portfolio could look. They aren’t jobs this business has done.</p>
      </PageIntro>
      <div className="shell pb-(--space-section)"><ProjectGallery projects={projects} /></div>
      <FinalCta />
    </>
  );
}
