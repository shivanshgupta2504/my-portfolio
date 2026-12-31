import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuArrowUpRight } from "react-icons/lu";
import { Tag } from "@/components/tag";
import { getBlogPostBySlug, getBlogPostSlugs } from "@/lib/blog";

export function generateStaticParams() {
  return getBlogPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  return {
    title: post.title,
    description: post.summary,
    alternates: post.canonical ? { canonical: post.canonical } : undefined,
  };
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<BlogPostFallback />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}

function BlogPostFallback() {
  return (
    <div className="mx-auto min-h-[36rem] max-w-3xl px-6 py-14 sm:py-16">
      <div className="h-5 w-24 animate-pulse rounded bg-line motion-reduce:animate-none" />
      <div className="mt-10 h-12 max-w-2xl animate-pulse rounded bg-surface motion-reduce:animate-none" />
      <div className="mt-5 h-6 max-w-xl animate-pulse rounded bg-surface motion-reduce:animate-none" />
    </div>
  );
}

async function BlogPostContent({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const { default: ArticleContent } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <article className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
        <LuArrowLeft aria-hidden="true" className="size-4" />
        All articles
      </Link>

      <header className="mt-8 border-b border-line pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Blog article</p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{post.summary}</p>
        <p className="mt-5 font-mono text-xs text-muted">
          <time dateTime={post.date}>{post.formattedDate}</time> · {post.readingTime} min read
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        {post.canonical && (
          <a
            href={post.canonical}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
          >
            Originally published on Medium
            <LuArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </header>

      {post.coverImage && post.coverAlt && post.coverWidth && post.coverHeight && (
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface p-3 sm:p-5">
          <Image
            src={`/blog/${post.coverImage}`}
            alt={post.coverAlt}
            width={post.coverWidth}
            height={post.coverHeight}
            sizes="(min-width: 768px) 48rem, 100vw"
            className="mx-auto h-auto max-h-[38rem] w-auto max-w-full rounded-md object-contain"
            priority
          />
        </div>
      )}

      <div className="prose prose-invert prose-stone mt-10 max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-2xl prose-h3:mt-8 prose-h3:text-xl prose-p:leading-8 prose-a:text-accent prose-a:no-underline hover:prose-a:text-accent-hover prose-strong:text-foreground prose-code:text-highlight prose-li:marker:text-accent prose-blockquote:border-accent prose-blockquote:text-foreground/90">
        <ArticleContent />
      </div>
    </article>
  );
}
