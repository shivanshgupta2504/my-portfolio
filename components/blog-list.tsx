"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import type { BlogPost } from "@/lib/blog";

const allPostsLabel = "All";

type BlogListPost = Pick<
  BlogPost,
  "slug" | "title" | "date" | "formattedDate" | "summary" | "tags" | "readingTime"
>;

export function BlogList({ posts }: { posts: BlogListPost[] }) {
  const [activeTag, setActiveTag] = useState(allPostsLabel);
  const tags = useMemo(
    () =>
      Array.from(new Set(posts.flatMap((post) => post.tags))).sort((first, second) =>
        first.localeCompare(second, "en", { sensitivity: "base" }),
      ),
    [posts],
  );
  const visiblePosts =
    activeTag === allPostsLabel ? posts : posts.filter((post) => post.tags.includes(activeTag));

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter articles by topic">
        {[allPostsLabel, ...tags].map((tag) => {
          const isActive = tag === activeTag;
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={isActive}
              aria-controls="blog-posts"
              onClick={() => setActiveTag(tag)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                isActive
                  ? "border-accent bg-accent font-medium text-background"
                  : "border-line text-muted hover:border-accent hover:text-foreground"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visiblePosts.length} {visiblePosts.length === 1 ? "article" : "articles"}
        {activeTag === allPostsLabel ? "" : ` tagged ${activeTag}`}.
      </p>

      <div id="blog-posts" className="mt-10 border-b border-line">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="grid border-t border-line py-8 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8"
          >
            <div className="font-mono text-xs text-muted">
              <time dateTime={post.date}>{post.formattedDate}</time>
              <p className="mt-1">{post.readingTime} min read</p>
            </div>
            <div className="mt-4 sm:mt-0">
              <h2 className="text-2xl font-semibold leading-tight tracking-tight">
                <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{post.summary}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-2" aria-label="Topics">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-background px-2.5 py-0.5 text-xs text-foreground/90"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover"
                >
                  Read article
                  <LuArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
