import { cacheLife } from "next/cache";
import { NavItem } from "@/components/nav-item";
import { SocialLinks } from "@/components/social-links";
import { navLinks, profile } from "@/lib/site-data";

// With Cache Components on, reading the clock during a build is only allowed
// inside a cached function. The year is worked out once per deploy.
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          © {year} {profile.name}
        </p>

        <nav aria-label="Footer">
          <ul className="flex gap-6 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavItem link={link} />
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </div>
    </footer>
  );
}
