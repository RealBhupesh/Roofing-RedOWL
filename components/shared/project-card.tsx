import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { projectCategories, type Project } from "@/content/projects";
import { IllustrativeTag } from "./illustrative-tag";

export function ProjectCard({ project, ratio = "aspect-3/2", sizes, headingLevel: Heading = "h3", priority }: { project: Project; ratio?: string; sizes: string; headingLevel?: "h2" | "h3"; priority?: boolean }) {
  return (
    <article className="group relative">
      <div className="relative">
        <ViewTransition name={`project-${project.slug}`}>
          <div className={`frame ${ratio}`}>
            <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes={sizes} quality={72} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
          </div>
        </ViewTransition>
        {project.illustrative && <IllustrativeTag />}
      </div>
      <div className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-[1fr_auto]">
        <Heading className="subhead">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{project.title}</Link>
        </Heading>
        <p className="small text-moss sm:pt-1">{projectCategories[project.category]}</p>
        <p className="small max-w-[52ch] text-moss sm:col-span-2">
          <span className="text-ink">{project.material}.</span> {project.summary}
        </p>
      </div>
    </article>
  );
}
