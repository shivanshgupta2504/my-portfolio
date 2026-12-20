import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills";

// Projects (phase 2) and Latest Posts (phase 3) get added between these
// sections once their content files exist.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Certifications />
      <Contact />
    </>
  );
}
