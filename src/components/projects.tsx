"use client";

import { motion } from "framer-motion";
import { liveProjects, buildProjects } from "@/lib/data";
import { ProjectCard } from "./project-card";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export function Projects() {
  return (
    <section
      id="work"
      className="border-b border-border bg-background px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Projects
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Live client websites
            </h2>
            <p className="mt-3 max-w-2xl text-base text-muted">
              Client e-commerce, travel, and tourism sites built as part of my
              work at Innenta Solutions — with my specific role noted on each
              card.
            </p>
          </div>
          <span className="shrink-0 font-mono text-xs text-muted">
            {liveProjects.length} live sites
          </span>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {liveProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>

        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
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
            </div>
            <span className="shrink-0 font-mono text-xs text-muted">
              {buildProjects.length} builds
            </span>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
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
