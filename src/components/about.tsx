"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stats = [
  { value: "2+", label: "Years experience" },
  { value: "5", label: "Live client sites" },
  { value: "2", label: "n8n workflows in progress" },
];

export function About() {
  return (
    <section
      id="about"
      className="border-b border-border bg-surface px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
            About
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From requirements to deployment
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Full-stack developer with 2+ years of experience building web
            applications for travel, e-commerce, and service businesses. I work
            directly with clients from requirements gathering through testing
            and deployment, build responsive interfaces with React.js and
            Next.js, and develop RESTful APIs with Node.js and Express.js. I
            also use n8n and the Gemini API to design AI agents and workflows
            for lead qualification, personalized replies, and appointment
            bookings.
          </p>

          <div className="mt-9 grid grid-cols-3 gap-4 border-t border-border pt-8 sm:gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold tracking-tight text-accent sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-border bg-surface-2 px-4 py-3">
            <span className="font-mono text-xs font-medium text-muted">
              profile.ts
            </span>
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
          </div>
          <pre className="whitespace-pre-wrap break-words p-5 font-mono text-[12.5px] leading-relaxed text-foreground sm:p-6 sm:text-[13px]">
            <code>
              <span className="text-muted">const</span> developer = {"{"}
              {"\n"}
              {"  "}name:{" "}
              <span className="text-accent">&quot;Ahnaf Thowfeek&quot;</span>,
              {"\n"}
              {"  "}role:{" "}
              <span className="text-accent">
                &quot;Full-Stack &amp; AI Automation&quot;
              </span>
              ,{"\n"}
              {"  "}location:{" "}
              <span className="text-accent">
                &quot;Colombo, Sri Lanka&quot;
              </span>
              ,{"\n"}
              {"  "}experience:{" "}
              <span className="text-accent">&quot;2+ years&quot;</span>,{"\n"}
              {"  "}web: [
              <span className="text-accent">&quot;Next.js&quot;</span>,{" "}
              <span className="text-accent">&quot;React.js&quot;</span>,{" "}
              <span className="text-accent">&quot;TypeScript&quot;</span>,{" "}
              <span className="text-accent">&quot;Node.js&quot;</span>],{"\n"}
              {"  "}data: [
              <span className="text-accent">&quot;MySQL&quot;</span>,{" "}
              <span className="text-accent">&quot;MongoDB&quot;</span>,{" "}
              <span className="text-accent">&quot;Drizzle ORM&quot;</span>],{"\n"}
              {"  "}automation: [
              <span className="text-accent">&quot;n8n&quot;</span>,{" "}
              <span className="text-accent">&quot;Gemini API&quot;</span>,{" "}
              <span className="text-accent">&quot;Telegram Bot API&quot;</span>
              ],{"\n"}
              {"};"}
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
