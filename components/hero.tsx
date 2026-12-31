import Link from "next/link";
import { LuArrowRight, LuArrowUpRight, LuMapPin } from "react-icons/lu";
import { HeroVisual } from "@/components/hero-visual";
import { SocialLinks } from "@/components/social-links";
import { profile } from "@/lib/site-data";

const buttonBase =
  "inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors";
const primaryButton = `${buttonBase} bg-accent text-background hover:bg-accent-hover`;
const secondaryButton = `${buttonBase} border border-line text-foreground hover:border-accent hover:text-accent`;

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-6 pt-16 pb-14 sm:pt-24 sm:pb-16 md:grid-cols-[minmax(0,3fr)_minmax(17rem,2fr)] md:gap-6">
        <div className="min-w-0">
          <h1 id="hero-heading" className="text-5xl font-semibold tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl text-muted">{profile.focus}</p>
          <p className="mt-8 max-w-xl border-l-2 border-accent pl-4 text-lg text-foreground/90">
            “{profile.tagline}”
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/projects" className={primaryButton}>
              View projects
              <LuArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/blog" className={secondaryButton}>
              Read the blog
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={secondaryButton}>
              Resume
              <LuArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <SocialLinks />
            <p className="inline-flex items-center gap-2 text-sm text-muted">
              <LuMapPin aria-hidden="true" className="size-4" />
              {profile.location}
            </p>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
