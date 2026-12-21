import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Journey } from "@/components/journey";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills";

// Projects, Blog and Resume have their own pages, linked from the header.
// The home page doesn't preview them.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Journey />
      <Skills />
      <Certifications />
      <Contact />
    </>
  );
}
