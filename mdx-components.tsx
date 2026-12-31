import type { AnchorHTMLAttributes } from "react";
import type { MDXComponents } from "mdx/types";

function MdxLink({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isExternal = href?.startsWith("http://") || href?.startsWith("https://");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      {...props}
    />
  );
}

// Project case studies and blog posts inherit typography from their `prose`
// containers. External links open separately so readers do not lose an article.
export function useMDXComponents(): MDXComponents {
  return { a: MdxLink };
}
