import { LuMail } from "react-icons/lu";
import { CopyEmailButton } from "@/components/copy-email-button";
import { Section } from "@/components/section";
import { SocialLinks } from "@/components/social-links";
import { contact, profile } from "@/lib/site-data";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-lg text-muted">{contact.intro}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-3 text-xl font-medium transition-colors hover:text-accent sm:text-2xl"
        >
          <LuMail aria-hidden="true" className="size-6 text-accent" />
          {profile.email}
        </a>
        <CopyEmailButton email={profile.email} />
      </div>

      <SocialLinks showLabels className="mt-10" />
    </Section>
  );
}
