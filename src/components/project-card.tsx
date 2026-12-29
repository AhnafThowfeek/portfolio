"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  CalendarDays,
  Film,
  Users,
} from "lucide-react";
import type { Project } from "@/lib/data";

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function ProjectPlaceholder({
  kind,
  name,
}: {
  kind: "movie" | "event" | "employee";
  name: string;
}) {
  const Icon = kind === "movie" ? Film : kind === "event" ? CalendarDays : Users;
  const label =
    kind === "movie"
      ? "Movie & TV discovery"
      : kind === "event"
        ? "Event booking & tracking"
        : "HR records & reporting";

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden bg-surface-2 px-6 text-center"
      role="img"
      aria-label={`${name} project placeholder illustration`}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface-2/90"
      />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-accent shadow-sm transition-transform duration-300 group-hover:scale-105">
        <Icon size={26} strokeWidth={1.75} />
      </div>
      <p className="relative mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
        {label}
      </p>
      <p className="relative mt-1 text-xs text-muted/80">
        No screenshot available
      </p>
    </div>
  );
}

export function FeaturedProjectCard({ project }: { project: Project }) {
  const [view, setView] = useState<"primary" | "secondary">("primary");
  const activeImage =
    view === "secondary" && project.secondaryImage
      ? project.secondaryImage
      : project.image;

  return (
    <motion.article
      variants={cardVariant}
      className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30 lg:grid lg:grid-cols-[1.25fr_0.75fr]"
    >
      {/* Large image area */}
      <div className="relative bg-surface-2">
        {activeImage && (
          <div className="relative aspect-[16/10] w-full overflow-hidden lg:h-full lg:min-h-[360px]">
            <Image
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className={`transition-transform duration-500 group-hover:scale-[1.02] ${
                view === "secondary" ? "object-contain bg-surface p-2" : "object-cover"
              }`}
              style={{
                objectPosition:
                  view === "secondary"
                    ? "50% 50%"
                    : activeImage.objectPosition ?? "50% 0%",
              }}
              priority={false}
            />
          </div>
        )}

        {project.secondaryImage && (
          <div
            role="group"
            aria-label="Preview view"
            className="absolute bottom-3 left-3 inline-flex rounded-full border border-border bg-background/90 p-1 shadow-sm backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setView("primary")}
              aria-pressed={view === "primary"}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                view === "primary"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {project.primaryImageLabel ?? "Preview"}
            </button>
            <button
              type="button"
              onClick={() => setView("secondary")}
              aria-pressed={view === "secondary"}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                view === "secondary"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {project.secondaryImage.label}
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
              Featured project
            </span>
            <span className="font-mono text-xs text-muted">{project.year}</span>
          </div>

          <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-1 font-mono text-xs text-accent">
            {project.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-medium text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between gap-3 border-t border-border pt-5">
          <span className="truncate font-mono text-xs text-muted">
            {project.domain}
          </span>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Visit site
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const isGitHub = project.url.includes("github.com");

  return (
    <motion.article
      variants={cardVariant}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30"
    >
      {/* Large visual preview or clean placeholder */}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        className="relative block overflow-hidden border-b border-border bg-surface-2"
      >
        {project.image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              style={{
                objectPosition: project.image.objectPosition ?? "50% 50%",
              }}
            />
          </div>
        ) : (
          <ProjectPlaceholder
            kind={project.placeholderKind ?? "movie"}
            name={project.name}
          />
        )}
      </a>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-accent">
            {project.tagline}
          </p>
          <span className="shrink-0 font-mono text-xs text-muted">
            {project.year}
          </span>
        </div>

        <h3 className="mt-2 text-xl font-bold tracking-tight text-foreground">
          {project.name}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-medium text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="truncate font-mono text-xs text-muted">
            {project.domain}
          </span>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${isGitHub ? "View source on GitHub" : "Visit live site"} for ${project.name}`}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            {isGitHub ? "GitHub" : "Visit site"}
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
