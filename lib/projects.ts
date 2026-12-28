import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";

const projectsDirectory = path.join(process.cwd(), "content", "projects");
const projectImagesDirectory = path.join(process.cwd(), "public", "projects");

const projectSchema = z
  .object({
    title: z.string().trim().min(1, "is required"),
    summary: z.string().trim().min(1, "is required").max(180, "must be 180 characters or fewer"),
    tags: z.array(z.string().trim().min(1)).min(1, "must contain at least one tag"),
    image: z
      .string()
      .trim()
      .regex(/^[^/\\]+$/, "must be a filename from public/projects, not a path")
      .optional(),
    repo: z.url("must be a valid URL").optional(),
    demo: z.url("must be a valid URL").optional(),
    work: z.boolean(),
    order: z.number().int().positive(),
  })
  .strict()
  .superRefine((project, context) => {
    if (new Set(project.tags).size !== project.tags.length) {
      context.addIssue({
        code: "custom",
        path: ["tags"],
        message: "must not contain duplicate tags",
      });
    }
    if (project.work && project.repo) {
      context.addIssue({
        code: "custom",
        path: ["repo"],
        message: "must be left out for a work project",
      });
    }
  });

type ProjectFields = z.infer<typeof projectSchema>;

export type Project = ProjectFields & {
  slug: string;
  hasWriteup: boolean;
};

type ProjectSource = Project & {
  body: string;
  filename: string;
};

function contentError(filename: string, message: string): Error {
  return new Error(`Invalid project content in content/projects/${filename}: ${message}`);
}

function readProject(filename: string): ProjectSource {
  const filePath = path.join(projectsDirectory, filename);
  const source = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "").replaceAll("\r\n", "\n");
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(source);

  if (!match) {
    throw contentError(filename, "start the file with a YAML header between two --- lines");
  }

  let unvalidatedFields: unknown;
  try {
    unvalidatedFields = parseYaml(match[1]);
  } catch (error) {
    const message = error instanceof Error ? error.message : "the YAML header could not be read";
    throw contentError(filename, message);
  }

  const result = projectSchema.safeParse(unvalidatedFields);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "header"} ${issue.message}`)
      .join("; ");
    throw contentError(filename, details);
  }

  const body = match[2].trim();
  if (result.data.work && !body) {
    throw contentError(filename, "a work project must include a case study below the YAML header");
  }
  if (!body && !result.data.repo) {
    throw contentError(filename, "add a case study or a repository URL");
  }
  if (result.data.image && !fs.existsSync(path.join(projectImagesDirectory, result.data.image))) {
    throw contentError(filename, `image "${result.data.image}" is missing from public/projects`);
  }

  return {
    ...result.data,
    slug: filename.replace(/\.mdx$/, ""),
    hasWriteup: body.length > 0,
    body,
    filename,
  };
}

function loadProjects(): ProjectSource[] {
  if (!fs.existsSync(projectsDirectory)) {
    throw new Error("Missing content/projects directory");
  }

  const filenames = fs
    .readdirSync(projectsDirectory)
    .filter((filename) => filename.endsWith(".mdx"))
    .sort();

  if (filenames.length === 0) {
    throw new Error("Add at least one .mdx file to content/projects");
  }

  const projects = filenames.map(readProject);
  const usedOrders = new Map<number, string>();
  const usedTitles = new Map<string, string>();

  for (const project of projects) {
    const existingOrder = usedOrders.get(project.order);
    if (existingOrder) {
      throw contentError(
        project.filename,
        `order ${project.order} is already used by content/projects/${existingOrder}`,
      );
    }
    usedOrders.set(project.order, project.filename);

    const normalizedTitle = project.title.toLocaleLowerCase("en");
    const existingTitle = usedTitles.get(normalizedTitle);
    if (existingTitle) {
      throw contentError(project.filename, `title is already used by content/projects/${existingTitle}`);
    }
    usedTitles.set(normalizedTitle, project.filename);
  }

  return projects.sort((first, second) => first.order - second.order);
}

// Local content is fixed for a build. Reading it at module scope lets Cache
// Components include it in the prerendered pages without a runtime file read.
const projects = loadProjects();

function toPublicProject(project: ProjectSource): Project {
  return {
    title: project.title,
    summary: project.summary,
    tags: project.tags,
    image: project.image,
    repo: project.repo,
    demo: project.demo,
    work: project.work,
    order: project.order,
    slug: project.slug,
    hasWriteup: project.hasWriteup,
  };
}

export function getAllProjects(): Project[] {
  return projects.map(toPublicProject);
}

export function getProjectBySlug(slug: string): Project | undefined {
  const project = projects.find((entry) => entry.slug === slug);
  return project ? toPublicProject(project) : undefined;
}

export function getProjectSlugs(): string[] {
  return projects.filter((project) => project.hasWriteup).map((project) => project.slug);
}

export function validateProjectContent(): number {
  return projects.length;
}
