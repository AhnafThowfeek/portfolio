"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-border bg-background px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Skills
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Tools &amp; technologies
        </h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {Object.entries(skills).map(([category, list]) => (
            <motion.div
              key={category}
              variants={item}
              className={`rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 ${
                category === "AI & Automation"
                  ? "sm:col-span-2 lg:col-span-2"
                  : ""
              }`}
            >
              <h3 className="text-sm font-semibold text-foreground">
                {category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {list.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-accent/30 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
