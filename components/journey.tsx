import { Section } from "@/components/section";
import { education, jobs } from "@/lib/site-data";

// Dot on the timeline line. The offset centers it on the 1px border.
function TimelineDot({ filled = false }: { filled?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1.5 -left-[6.5px] size-3 rounded-full border-2 ${
        filled ? "border-accent bg-accent" : "border-muted bg-background"
      }`}
    />
  );
}

// "Journey" rather than "Experience", because it also covers education.
export function Journey() {
  return (
    <Section id="journey" title="Journey">
      <ol className="ml-2 space-y-10 border-l border-line">
        {jobs.map((job) => (
          <li key={`${job.org}-${job.role}`} className="relative pl-8">
            <TimelineDot filled />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">
                {job.role} <span className="text-accent">· {job.org}</span>
              </h3>
              <p className="font-mono text-sm text-muted">{job.period}</p>
            </div>
            <p className="text-sm text-muted">{job.location}</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{job.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {job.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}

        {education.map((entry) => (
          <li key={entry.school} className="relative pl-8">
            <TimelineDot />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">{entry.degree}</h3>
              <p className="font-mono text-sm text-muted">{entry.period}</p>
            </div>
            <p className="text-sm text-muted">
              {entry.school} · {entry.grade}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
