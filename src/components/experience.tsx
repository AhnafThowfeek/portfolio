"use client";

import { motion } from "framer-motion";
import { experience, education, certifications } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-border bg-surface px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Background
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Experience &amp; education
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Experience
            </h3>
            <div className="mt-6 space-y-8">
              {experience.map((role) => (
                <div
                  key={`${role.org}-${role.role}`}
                  className="relative border-l-2 border-border pl-6"
                >
                  <span className="absolute -left-[6px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface" />
                  <p className="font-mono text-xs text-muted">{role.period}</p>
                  <h4 className="mt-1 text-lg font-bold text-foreground">
                    {role.role}
                  </h4>
                  <p className="text-sm font-medium text-accent">
                    {role.org} · {role.location}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {role.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Education
            </h3>
            <div className="mt-6 space-y-6">
              {education.map((ed) => (
                <div
                  key={`${ed.school}-${ed.period}`}
                  className="relative border-l-2 border-border pl-6"
                >
                  <span className="absolute -left-[6px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface" />
                  <p className="font-mono text-xs text-muted">{ed.period}</p>
                  <h4 className="mt-1 text-base font-bold text-foreground">
                    {ed.school}
                  </h4>
                  <p className="text-sm text-muted">{ed.credential}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-10 font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Certifications
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {certifications.map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl border border-border bg-background p-4"
                >
                  <p className="text-sm font-semibold text-foreground">
                    {c.name}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    {c.issuer} · {c.date}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
