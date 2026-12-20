import { Section } from "@/components/section";
import { about } from "@/lib/site-data";

// max-w-3xl keeps lines short enough to read comfortably.
export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-foreground/90">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
