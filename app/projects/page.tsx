import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Work, personal and hackathon projects by Shivansh Gupta.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
      <span aria-hidden="true" className="block h-0.5 w-10 rounded-full bg-accent" />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Projects</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Things I&apos;ve built at work and on my own. Work projects are written up without code
        because the code is private.
      </p>

      <div className="mt-10 space-y-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
