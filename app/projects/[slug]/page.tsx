import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { FinalCta } from "@/components/shared/final-cta";
import { IllustrativeTag } from "@/components/shared/illustrative-tag";
import { MaterialStudy } from "@/components/shared/material-study";
import { materials } from "@/content/materials";
import { getProject, projectCategories, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? pageMetadata({ title: `${project.title}, an illustrative project`, description: project.summary, path: `/projects/${slug}` }) : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    ["Service", projectCategories[project.category]],
    ["Material", project.material],
    ["Home", project.home],
  ];

  return (
    <>
      <div className="shell pt-6 pb-10 lg:pt-8 lg:pb-14">
        <Breadcrumb trail={[{ label: "Our Work", href: "/projects" }]} current={project.title} />
        <h1 className="display mt-6 lg:mt-12">{project.title}</h1>
        <p className="lede mt-5 max-w-[48ch] text-moss">{project.summary}</p>
      </div>
      <div className="relative">
        <ViewTransition name={`project-${project.slug}`}>
          <div className="frame rounded-none! aspect-3/2 lg:aspect-auto lg:h-[min(56vw,86vh)]">
            <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="100vw" quality={72} preload />
          </div>
        </ViewTransition>
        {project.illustrative && <IllustrativeTag />}
      </div>

      <section className="section" aria-labelledby="about-project">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="about-project" className="sr-only">About this project</h2>
            <p className="heading max-w-[24ch] text-pretty">{project.story}</p>
          </div>
          <dl className="self-start border-t border-forest/25 lg:col-span-4 lg:col-start-9">
            {facts.map(([term, value]) => (
              <div key={term} className="border-b border-forest/25 py-4">
                <dt className="small text-moss">{term}</dt>
                <dd className="mt-0.5">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pb-(--space-section)" aria-label="Details">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <div className="relative">
              <div className="frame aspect-4/3"><Image src={project.detail.src} alt={project.detail.alt} width={project.detail.width} height={project.detail.height} sizes="(min-width: 60rem) 56vw, 94vw" quality={72} /></div>
              {project.illustrative && <IllustrativeTag />}
            </div>
          </figure>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="subhead">Sample scope</h2>
            <ul className="mt-4 border-t border-forest/25">
              {project.scope.map((item) => <li key={item} className="border-b border-forest/25 py-3.5 leading-snug">{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-dark section night text-white" aria-labelledby="choices">
        <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="choices" className="heading">What shaped the look.</h2>
            <dl className="mt-8">
              {project.choices.map((c) => (
                <div key={c.title} className="border-t border-white/25 py-5">
                  <dt className="font-[550]">{c.title}</dt>
                  <dd className="mt-1 max-w-[46ch] text-mist">{c.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <MaterialStudy id={project.materialStudy} sizes="(min-width: 60rem) 46vw, 92vw" />
            <figcaption className="small mt-4 text-mist">{materials[project.materialStudy].name}, drawn as a 3D study. It shows the type of material, not a specific product.</figcaption>
          </figure>
        </div>
      </section>

      <nav aria-label="Next project" className="border-b border-forest/15">
        <Link href={`/projects/${next.slug}`} className="group shell flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-12 lg:py-16">
          <span className="text-moss">Next project</span>
          <span className="heading group-hover:underline group-hover:decoration-2 group-hover:underline-offset-8">{next.title}</span>
        </Link>
      </nav>
      <FinalCta heading="Have a similar roof in mind?" label="Discuss a similar project" href={`/estimate?service=${project.category}`} />
    </>
  );
}
