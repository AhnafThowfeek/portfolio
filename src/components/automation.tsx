"use client";

import { motion } from "framer-motion";
import { Clock, Workflow } from "lucide-react";
import { automationProjects } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function WorkflowPlaceholder({
  steps,
  name,
}: {
  steps: string[];
  name: string;
}) {
  return (
    <div
      className="relative flex min-h-[168px] flex-col items-center justify-center overflow-hidden border-b border-border bg-surface-2 px-5 py-8"
      role="img"
      aria-label={`Planned n8n workflow diagram placeholder for ${name}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(var(--border) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="relative flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
        <Workflow size={13} />
        Planned n8n flow
      </div>

      <div className="relative mt-4 flex flex-wrap items-center justify-center gap-2">
        {steps.map((step, i) => (
          <span
            key={step}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] font-medium text-foreground shadow-sm"
          >
            <span className="text-accent">{i + 1}.</span>
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Automation() {
  return (
    <section
      id="automation"
      className="border-b border-border bg-surface px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Automation (n8n)
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          AI automation workflows
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Workflows originally prototyped during an n8n free trial and now being
          rebuilt locally. Shown below are their planned designs — both are in
          progress and not yet finished.
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 grid gap-6 lg:grid-cols-2"
        >
          {automationProjects.map((project) => (
            <motion.article
              key={project.slug}
              variants={item}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30"
            >
              <WorkflowPlaceholder
                steps={project.flowSteps}
                name={project.name}
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                    <Clock size={12} />
                    {project.status}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground">
                  {project.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {project.tagline}
                </p>

                <div className="mt-5 space-y-4 text-sm leading-relaxed">
                  <div>
                    <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                      Problem
                    </h4>
                    <p className="mt-1 text-foreground/90">{project.problem}</p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                      Planned workflow
                    </h4>
                    <ul className="mt-1.5 space-y-1.5 text-muted">
                      {project.workflow.map((step) => (
                        <li key={step} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <div className="border-t border-border pt-4">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                      Tools &amp; integrations
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-medium text-muted"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-muted">
                      {project.note}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
