import { LuArrowUpRight } from "react-icons/lu";
import { Section } from "@/components/section";
import { certifications } from "@/lib/site-data";

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid gap-6 sm:grid-cols-2">
        {certifications.map((cert) => (
          <li key={cert.title} className="flex flex-col rounded-xl border border-line bg-surface p-6">
            <p className="font-mono text-xs text-muted">
              {cert.issuer} · {cert.date}
            </p>
            <h3 className="mt-2 font-semibold">{cert.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{cert.description}</p>
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1 self-start text-sm font-medium text-accent hover:text-accent-hover"
            >
              Verify certificate
              <LuArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
