import { Section } from "@/components/section";
import { Tag } from "@/components/tag";
import { skillGroups } from "@/lib/site-data";

// One card with a row per group. Rows grow with their content, so a short
// group like "Languages" doesn't leave an empty box.
export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="divide-y divide-line rounded-xl border border-line bg-surface">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-3 p-6 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <h3 className="font-mono text-xs tracking-wider text-accent uppercase sm:pt-2">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
