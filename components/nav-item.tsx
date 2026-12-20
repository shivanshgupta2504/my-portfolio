import Link from "next/link";
import type { NavLink } from "@/lib/site-data";

const linkClass = "text-muted transition-colors hover:text-foreground";

// Page links use Next.js <Link> for fast in-site navigation. Files in public/
// (the resume PDF) use a plain link that opens in a new tab.
export function NavItem({ link }: { link: NavLink }) {
  if (link.isFile) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className={linkClass}>
      {link.label}
    </Link>
  );
}
