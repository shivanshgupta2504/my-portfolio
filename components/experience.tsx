import { Section } from "@/components/section";
import { education, jobs, type ExperienceGroup } from "@/lib/site-data";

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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-foreground/90">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Group({ group }: { group: ExperienceGroup }) {
  const extra = group.more ?? [];

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="font-medium">{group.title}</h4>
        {group.period && <p className="font-mono text-xs text-muted">{group.period}</p>}
      </div>
      {group.summary && <p className="mt-2 leading-relaxed text-muted">{group.summary}</p>}
      <BulletList items={group.highlights} />

      {extra.length > 0 && (
        // <details> gives a show/hide toggle that works without JavaScript.
        <details className="group mt-3">
          <summary className="cursor-pointer list-none text-sm font-medium text-accent hover:text-accent-hover [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show {extra.length} more</span>
            <span className="hidden group-open:inline">Show less</span>
          </summary>
          <BulletList items={extra} />
        </details>
      )}
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="ml-2 space-y-14 border-l border-line">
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

            <div className="mt-6 space-y-10">
              {job.groups.map((group) => (
                <Group key={group.title} group={group} />
              ))}
            </div>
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
