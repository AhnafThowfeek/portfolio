"use client";

import { motion } from "framer-motion";
import { liveProjects, buildProjects } from "@/lib/data";
import { FeaturedProjectCard, ProjectCard } from "./project-card";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export function Projects() {
  const [featured, ...otherLiveProjects] = liveProjects;

  return (
    <section
      id="work"
      className="border-b border-border bg-background px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Projects
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Live client websites
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Production e-commerce, travel, and tourism sites — click any card to
          explore the live website.
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 space-y-6"
        >
          {featured && <FeaturedProjectCard project={featured} />}

          <div className="grid gap-6 md:grid-cols-2">
            {otherLiveProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </motion.div>

        <div className="mt-20">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
            More Builds
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Personal &amp; academic projects
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Independent and academic software projects built with React.js,
            Node.js, PHP, and Java — linked to GitHub.
          </p>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {buildProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
