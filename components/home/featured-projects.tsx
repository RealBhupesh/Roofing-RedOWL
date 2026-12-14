import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { ProjectCard } from "@/components/shared/project-card";

export function FeaturedProjects() {
  const [lead, second, third] = featuredProjects;
  return (
    <section className="section" aria-labelledby="work-title">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="work-title" className="title max-w-[15ch]">See what a finished project can look like.</h2>
          <Link href="/projects" className="text-link inline-flex min-h-11 items-center self-start font-[550] lg:self-end">See all projects</Link>
        </div>
        <div className="mt-12 grid gap-y-14 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          <div className="lg:col-span-12"><ProjectCard project={lead} ratio="aspect-3/2 lg:aspect-16/9 [&_img]:object-[50%_20%]" sizes="(min-width: 86rem) 80rem, 94vw" /></div>
          <div className="lg:col-span-7"><ProjectCard project={second} ratio="aspect-3/2" sizes="(min-width: 60rem) 54vw, 94vw" /></div>
          <div className="lg:col-span-5 lg:pt-28"><ProjectCard project={third} ratio="aspect-3/2 lg:aspect-5/4" sizes="(min-width: 60rem) 48vw, 94vw" /></div>
        </div>
      </div>
    </section>
  );
}
