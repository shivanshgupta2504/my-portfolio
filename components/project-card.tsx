import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { LuArrowRight, LuArrowUpRight, LuLockKeyhole } from "react-icons/lu";
import { Tag } from "@/components/tag";
import type { Project } from "@/lib/projects";

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    const isPassThroughFormat = /\.(gif|svg)$/i.test(project.image);
    return (
      <Image
        src={`/projects/${project.image}`}
        alt={`${project.title} project preview`}
        fill
        sizes="(min-width: 768px) 40vw, 100vw"
        className="object-cover"
        unoptimized={isPassThroughFormat}
      />
    );
  }

  const initials = project.title
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <div className="project-placeholder absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <span className="rounded-xl border border-accent/30 bg-background/85 px-5 py-3 font-mono text-xl font-medium text-accent shadow-lg shadow-background/60">
        {initials}
      </span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const projectHref = `/projects/${project.slug}`;
  const primaryHref = project.hasWriteup ? projectHref : project.repo;
  const primaryLabel = project.hasWriteup ? "Read case study" : "View repository";

  return (
    <article className="group grid overflow-hidden rounded-xl border border-line bg-surface transition duration-200 hover:-translate-y-1 hover:border-accent/50 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] motion-reduce:transform-none">
      <div className="relative min-h-56 overflow-hidden border-b border-line md:min-h-64 md:border-r md:border-b-0">
        <ProjectVisual project={project} />
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">
          {project.hasWriteup ? (
            <Link href={projectHref} className="hover:text-accent">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h2>
        <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          {primaryHref && (
            <Link
              href={primaryHref}
              target={project.hasWriteup ? undefined : "_blank"}
              rel={project.hasWriteup ? undefined : "noopener noreferrer"}
              className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover"
            >
              {primaryLabel}
              {project.hasWriteup ? (
                <LuArrowRight aria-hidden="true" className="size-4" />
              ) : (
                <LuArrowUpRight aria-hidden="true" className="size-4" />
              )}
            </Link>
          )}
          {project.work ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <LuLockKeyhole aria-hidden="true" className="size-4" />
              Work project · code is private
            </span>
          ) : (
            project.repo &&
            project.hasWriteup && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted hover:text-foreground"
              >
                <FaGithub aria-hidden="true" className="size-4" />
                GitHub
                <span className="sr-only"> for {project.title} (opens in a new tab)</span>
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
              Demo
              <LuArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
