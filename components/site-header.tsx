import Link from "next/link";
import { Logo } from "@/components/logo";
import { NavItem } from "@/components/nav-item";
import { navLinks, profile } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-background/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight">
          <Logo className="size-7" />
          {/* On phones the name is hidden to make room for the links, but
              screen readers still announce it. */}
          <span className="sr-only sm:not-sr-only">{profile.name}</span>
        </Link>

        <ul className="flex items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <li key={link.href}>
              <NavItem link={link} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
