"use client";

import { useState } from "react";
import { projectCategories, type Project } from "@/content/projects";
import { ProjectCard } from "./project-card";

type Filter = "all" | Project["category"];

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const present = (Object.keys(projectCategories) as Project["category"][]).filter((c) => projects.some((p) => p.category === c));
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects by service" className="flex flex-wrap gap-2.5">
        {(["all", ...present] as Filter[]).map((value) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className="min-h-11 rounded-lg border border-forest/40 px-4.5 font-[500] transition-colors duration-200 hover:border-forest aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-white">
            {value === "all" ? "All" : projectCategories[value]}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
      <ul className="mt-10 grid items-start gap-x-8 gap-y-14 lg:mt-14 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-24">
        {visible.map((project, i) => (
          <li key={project.slug} className={i % 2 ? "lg:mt-24" : ""}>
            <ProjectCard project={project} headingLevel="h2" priority={i === 0} ratio={i % 4 === 1 || i % 4 === 2 ? "aspect-3/2 lg:aspect-5/4" : "aspect-3/2"} sizes="(min-width: 60rem) 46vw, 94vw" />
          </li>
        ))}
      </ul>
    </>
  );
}
