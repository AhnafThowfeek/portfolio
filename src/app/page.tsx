import { NavTabs } from "@/components/nav-tabs";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { Automation } from "@/components/automation";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <NavTabs />
      <main>
        <Hero />
        <About />
        <Projects />
        <Automation />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
