import type { Metadata } from "next";
import { BlogList } from "@/components/blog-list";
import { getAllBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes by Shivansh Gupta on AI systems, software engineering and machine learning.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
      <span aria-hidden="true" className="block h-0.5 w-10 rounded-full bg-accent" />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Blog</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Notes on building AI systems, software engineering and the mathematics behind machine learning.
      </p>
      <BlogList posts={posts} />
    </div>
  );
}
