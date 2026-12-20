import type { IconType } from "react-icons";
import { FaGithub, FaHackerrank, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { socialLinks, type SocialId } from "@/lib/site-data";

const icons: Record<SocialId, IconType> = {
  linkedin: FaLinkedin,
  github: FaGithub,
  hackerrank: FaHackerrank,
  leetcode: SiLeetcode,
};

type SocialLinksProps = {
  // Show the site name next to each icon (used in the Contact section).
  showLabels?: boolean;
  className?: string;
};

export function SocialLinks({ showLabels = false, className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${className}`}>
      {socialLinks.map((link) => {
        const Icon = icons[link.id];
        return (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={showLabels ? undefined : link.label}
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
            >
              <Icon aria-hidden="true" className="size-5" />
              {showLabels && <span className="text-sm">{link.label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
