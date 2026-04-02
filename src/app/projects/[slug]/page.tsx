import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GlobeGameJamCaseStudyView } from "@/components/projects/globe-game-jam-case-study";
import { ProjectCaseStudyView } from "@/components/projects/project-case-study";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { projectCaseStudies } from "@/data/project-case-studies";
import { projects, projectsBySlug } from "@/data/projects";
import { siteConfig } from "@/data/site";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsBySlug[slug];

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsBySlug[slug];
  const projectCaseStudy = projectCaseStudies[slug];

  if (!project) {
    notFound();
  }

  if (slug === "globe-game-jam-2025") {
    return <GlobeGameJamCaseStudyView project={project} />;
  }

  if (projectCaseStudy) {
    return <ProjectCaseStudyView detail={projectCaseStudy} project={project} />;
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/[0.68] transition hover:text-white"
          href="/#projects"
        >
          <span aria-hidden="true">←</span>
          Back to projects
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/[0.54]">
              {project.year} · {project.role}
            </p>
            <h1 className="mt-5 font-display text-5xl leading-none sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/[0.68] sm:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-line">
            <Image
              alt={project.title}
              className="block aspect-[4/5] h-full w-full object-cover"
              src={project.cover}
              width={1200}
              height={1500}
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 border-t border-line pt-10 lg:grid-cols-3">
          <article className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/[0.5]">
              Challenge
            </p>
            <p className="text-base leading-8 text-white/[0.68]">
              {project.challenge}
            </p>
          </article>

          <article className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/[0.5]">
              Process
            </p>
            <p className="text-base leading-8 text-white/[0.68]">
              {project.process}
            </p>
          </article>

          <article className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/[0.5]">
              Outcome
            </p>
            <p className="text-base leading-8 text-white/[0.68]">
              {project.outcome}
            </p>
          </article>
        </div>

        <div className="mt-12 border-t border-line pt-10">
          <p className="max-w-xl text-sm leading-7 text-white/[0.68]">
            Want to turn this into your own case study archive?
          </p>
          <ButtonLink className="mt-5" href={`mailto:${siteConfig.email}`}>
            Contact {siteConfig.name}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
