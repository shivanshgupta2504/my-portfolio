import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";

const blogDirectory = path.join(process.cwd(), "content", "blog");
const blogImagesDirectory = path.join(process.cwd(), "public", "blog");

const blogPostSchema = z
  .object({
    title: z.string().trim().min(1, "is required"),
    date: z.iso.date("must use YYYY-MM-DD format"),
    summary: z.string().trim().min(1, "is required").max(200, "must be 200 characters or fewer"),
    tags: z.array(z.string().trim().min(1)).min(1, "must contain at least one tag"),
    notify: z.enum(["new", "update", "none"]),
    canonical: z.url("must be a valid URL").optional(),
    coverImage: z
      .string()
      .trim()
      .regex(/^[^/\\]+$/, "must be a filename from public/blog, not a path")
      .optional(),
    coverAlt: z.string().trim().min(1).optional(),
    coverWidth: z.number().int().positive().optional(),
    coverHeight: z.number().int().positive().optional(),
  })
  .strict()
  .superRefine((post, context) => {
    const normalizedTags = post.tags.map((tag) => tag.toLocaleLowerCase("en"));
    if (new Set(normalizedTags).size !== normalizedTags.length) {
      context.addIssue({
        code: "custom",
        path: ["tags"],
        message: "must not contain duplicate tags",
      });
    }
    if (post.coverImage && (!post.coverAlt || !post.coverWidth || !post.coverHeight)) {
      context.addIssue({
        code: "custom",
        path: ["coverImage"],
        message: "requires coverAlt, coverWidth and coverHeight",
      });
    }
    if (!post.coverImage && (post.coverAlt || post.coverWidth || post.coverHeight)) {
      context.addIssue({
        code: "custom",
        path: ["coverImage"],
        message: "is required when cover metadata is set",
      });
    }
  });

type BlogPostFields = z.infer<typeof blogPostSchema>;

export type BlogPost = BlogPostFields & {
  slug: string;
  formattedDate: string;
  readingTime: number;
};

type BlogPostSource = BlogPost & {
  body: string;
  filename: string;
};

function contentError(filename: string, message: string): Error {
  return new Error(`Invalid blog content in content/blog/${filename}: ${message}`);
}

function estimateReadingTime(body: string): number {
  const words = body.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatBlogDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function readBlogPost(filename: string): BlogPostSource {
  const filePath = path.join(blogDirectory, filename);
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

  const result = blogPostSchema.safeParse(unvalidatedFields);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "header"} ${issue.message}`)
      .join("; ");
    throw contentError(filename, details);
  }

  const body = match[2].trim();
  if (!body) {
    throw contentError(filename, "add the article below the YAML header");
  }
  if (result.data.coverImage && !fs.existsSync(path.join(blogImagesDirectory, result.data.coverImage))) {
    throw contentError(filename, `cover image "${result.data.coverImage}" is missing from public/blog`);
  }

  const slug = filename.replace(/\.mdx$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw contentError(filename, "the filename must use lowercase words separated by hyphens");
  }

  return {
    ...result.data,
    slug,
    formattedDate: formatBlogDate(result.data.date),
    readingTime: estimateReadingTime(body),
    body,
    filename,
  };
}

function loadBlogPosts(): BlogPostSource[] {
  if (!fs.existsSync(blogDirectory)) {
    throw new Error("Missing content/blog directory");
  }

  const filenames = fs
    .readdirSync(blogDirectory)
    .filter((filename) => filename.endsWith(".mdx"))
    .sort();

  if (filenames.length === 0) {
    throw new Error("Add at least one .mdx file to content/blog");
  }

  const posts = filenames.map(readBlogPost);
  const usedTitles = new Map<string, string>();
  const usedCanonicals = new Map<string, string>();

  for (const post of posts) {
    const normalizedTitle = post.title.toLocaleLowerCase("en");
    const existingTitle = usedTitles.get(normalizedTitle);
    if (existingTitle) {
      throw contentError(post.filename, `title is already used by content/blog/${existingTitle}`);
    }
    usedTitles.set(normalizedTitle, post.filename);

    if (post.canonical) {
      const existingCanonical = usedCanonicals.get(post.canonical);
      if (existingCanonical) {
        throw contentError(post.filename, `canonical URL is already used by content/blog/${existingCanonical}`);
      }
      usedCanonicals.set(post.canonical, post.filename);
    }
  }

  return posts.sort((first, second) => second.date.localeCompare(first.date));
}

// Blog files are fixed for a build, so Cache Components can include this
// module-scope read in the prerendered list and article pages.
const posts = loadBlogPosts();

function toPublicPost(post: BlogPostSource): BlogPost {
  return {
    title: post.title,
    date: post.date,
    summary: post.summary,
    tags: post.tags,
    notify: post.notify,
    canonical: post.canonical,
    coverImage: post.coverImage,
    coverAlt: post.coverAlt,
    coverWidth: post.coverWidth,
    coverHeight: post.coverHeight,
    slug: post.slug,
    formattedDate: post.formattedDate,
    readingTime: post.readingTime,
  };
}

export function getAllBlogPosts(): BlogPost[] {
  return posts.map(toPublicPost);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const post = posts.find((entry) => entry.slug === slug);
  return post ? toPublicPost(post) : undefined;
}

export function getBlogPostSlugs(): string[] {
  return posts.map((post) => post.slug);
}

export function validateBlogContent(): number {
  return posts.length;
}
