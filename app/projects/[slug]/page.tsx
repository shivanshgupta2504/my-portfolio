import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa6";
import { LuArrowLeft, LuArrowUpRight, LuLockKeyhole } from "react-icons/lu";
import { Tag } from "@/components/tag";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.hasWriteup) notFound();

  return {
    title: project.title,
    description: project.summary,
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectCaseStudyFallback />}>
      <ProjectCaseStudy params={params} />
    </Suspense>
  );
}

function ProjectCaseStudyFallback() {
  return (
    <div className="mx-auto min-h-[32rem] max-w-3xl px-6 py-14 sm:py-16">
      <div className="h-5 w-28 animate-pulse rounded bg-line motion-reduce:animate-none" />
      <div className="mt-10 h-12 max-w-xl animate-pulse rounded bg-surface motion-reduce:animate-none" />
      <div className="mt-5 h-6 max-w-2xl animate-pulse rounded bg-surface motion-reduce:animate-none" />
    </div>
  );
}

async function ProjectCaseStudy({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.hasWriteup) notFound();

  const { default: ProjectContent } = await import(`@/content/projects/${slug}.mdx`);
  const isPassThroughFormat = project.image ? /\.(gif|svg)$/i.test(project.image) : false;

  return (
    <article className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"
      >
        <LuArrowLeft aria-hidden="true" className="size-4" />
        All projects
      </Link>

      <header className="mt-8 border-b border-line pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Project case study</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          {project.work ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <LuLockKeyhole aria-hidden="true" className="size-4" />
              Work project · code is private
            </span>
          ) : (
            project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
              >
                <FaGithub aria-hidden="true" className="size-4" />
                View on GitHub
                <LuArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted hover:text-foreground"
            >
              View demo
              <LuArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </header>

      {project.image && (
        <div className="relative mt-10 aspect-video overflow-hidden rounded-xl border border-line bg-surface">
          <Image
            src={`/projects/${project.image}`}
            alt={`${project.title} project preview`}
            fill
            sizes="(min-width: 768px) 48rem, 100vw"
            className="object-cover"
            unoptimized={isPassThroughFormat}
            priority
          />
        </div>
      )}

      <div className="prose prose-invert prose-stone mt-10 max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-2xl prose-p:leading-8 prose-a:text-accent prose-a:no-underline hover:prose-a:text-accent-hover prose-strong:text-foreground prose-code:text-highlight prose-li:marker:text-accent">
        <ProjectContent />
      </div>
    </article>
  );
}
