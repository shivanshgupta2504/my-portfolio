import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

// Shared wrapper for home page sections: anchor id, heading, spacing and the
// scroll-in animation. Every section uses the same padding, so the gaps
// between sections stay even.
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="reveal scroll-mt-16 border-t border-line/70">
      <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
        {/* Short orange line above the heading, aligned with the text below. */}
        <span aria-hidden="true" className="block h-0.5 w-10 rounded-full bg-accent" />
        <h2 id={headingId} className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
