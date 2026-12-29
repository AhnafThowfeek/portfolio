"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.53 9.53 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border bg-background px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-10 lg:py-28"
    >
      {/* Subtle single-accent ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"
      >
        <div>
          <motion.div variants={item} className="inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for freelance &amp; junior roles
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Ahnaf Thowfeek
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 text-xl font-semibold tracking-tight text-accent sm:text-2xl"
          >
            Full-Stack &amp; AI Automation Developer
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]"
          >
            2+ years of experience building web applications for travel,
            e-commerce, and service businesses. I craft responsive interfaces
            with React.js and Next.js, RESTful APIs with Node.js and Express.js,
            and AI workflows with n8n and the Gemini API.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="/Ahnaf_Thowfeek_CV.pdf"
              download="Ahnaf_Thowfeek_CV.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download size={16} />
              Download CV
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View projects
              <ArrowDownRight size={16} />
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-accent" />
              Colombo, Sri Lanka
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/AhnafThowfeek"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-accent-soft hover:text-accent"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://linkedin.com/in/ahnaf-thowfeek"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-accent-soft hover:text-accent"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href="mailto:mtmahnaf21@gmail.com"
                aria-label="Send email to Ahnaf Thowfeek"
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-accent-soft hover:text-accent"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:mx-0 lg:ml-auto"
        >
          <div className="relative rounded-3xl border border-border bg-surface p-2.5 shadow-xl shadow-black/5 dark:shadow-black/30">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface-2">
              <Image
                src="/images/profile.png"
                alt="Portrait of Ahnaf Thowfeek"
                fill
                sizes="(max-width: 640px) 340px, 380px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
