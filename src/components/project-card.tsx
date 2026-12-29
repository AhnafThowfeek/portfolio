"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  CalendarDays,
  Film,
  Globe,
  Users,
} from "lucide-react";
import type { Project } from "@/lib/data";

const cardVariant = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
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
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-accent shadow-sm transition-transform duration-300 group-hover:scale-105">
        <Icon size={25} strokeWidth={1.75} />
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

function FramedShowcase({
  project,
  view,
  onViewChange,
}: {
  project: Project;
  view: "primary" | "secondary";
  onViewChange: (next: "primary" | "secondary") => void;
}) {
  const activeImage =
    view === "secondary" && project.secondaryImage
      ? project.secondaryImage
      : project.image;

  if (!activeImage) return null;

  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1618] via-[#0E2424] to-[#0A302E] p-4 sm:p-5">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/20 blur-2xl"
      />

      {/* Top label & optional view toggle */}
      <div className="relative flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
            {project.showcaseCategory ?? "Client Project"}
          </p>
          <p className="mt-1 truncate text-sm font-semibold leading-snug text-white">
            {project.showcaseTitle ?? project.name}
          </p>
        </div>

        {project.secondaryImage && (
          <div
            role="group"
            aria-label="Preview view"
            className="inline-flex shrink-0 rounded-full border border-white/15 bg-black/35 p-0.5 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onViewChange("primary");
              }}
              aria-pressed={view === "primary"}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                view === "primary"
                  ? "bg-accent text-accent-foreground"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {project.primaryImageLabel ?? "Preview"}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onViewChange("secondary");
              }}
              aria-pressed={view === "secondary"}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                view === "secondary"
                  ? "bg-accent text-accent-foreground"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {project.secondaryImage.label}
            </button>
          </div>
        )}
      </div>

      {/* Centered browser mockup framing the clean screenshot (zero agency contact info) */}
      <div className="relative my-3 overflow-hidden rounded-xl border border-white/15 bg-surface shadow-2xl shadow-black/40 transition-transform duration-500 group-hover:scale-[1.02]">
        <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#151D27] px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-2 flex min-w-0 items-center gap-1 truncate font-mono text-[10px] text-white/60">
            <Globe size={9} className="shrink-0" />
            <span className="truncate">{project.domain}</span>
          </span>
        </div>
        <div
          className={`relative w-full bg-[#0F172A] ${
            view === "secondary" ? "aspect-[16/7.5]" : "aspect-[16/10]"
          }`}
        >
          <Image
            key={activeImage.src}
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
            className={
              view === "secondary"
                ? "bg-white object-contain object-center"
                : "object-cover"
            }
            style={
              view === "secondary"
                ? undefined
                : { objectPosition: activeImage.objectPosition ?? "50% 0%" }
            }
          />
        </div>
      </div>

      {/* Bottom domain caption */}
      <div className="relative flex items-center justify-between gap-2 text-[11px] text-white/70">
        <span className="truncate font-mono">{project.domain}</span>
        {project.secondaryImage ? (
          <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px]">
            {view === "secondary" ? "Admin view" : "Storefront"}
          </span>
        ) : (
          <span className="shrink-0 font-mono text-[10px] text-white/55">
            {project.year}
          </span>
        )}
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const [view, setView] = useState<"primary" | "secondary">("primary");
  const isGitHub = project.url.includes("github.com");

  return (
    <motion.article
      variants={cardVariant}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30"
    >
      {/* Visual header */}
      {project.image ? (
        <div className="border-b border-border">
          <FramedShowcase
            project={project}
            view={view}
            onViewChange={setView}
          />
        </div>
      ) : (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          className="relative block overflow-hidden border-b border-border bg-surface-2"
        >
          <ProjectPlaceholder
            kind={project.placeholderKind ?? "movie"}
            name={project.name}
          />
        </a>
      )}

      {/* Details */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate font-mono text-[11px] font-medium uppercase tracking-wide text-accent">
            {project.tagline}
          </p>
          <span className="shrink-0 font-mono text-[11px] text-muted">
            {project.year}
          </span>
        </div>

        <h3 className="mt-2 text-lg font-bold tracking-tight text-foreground sm:text-xl">
          {project.name}
        </h3>

        {project.role && (
          <p className="mt-1.5 inline-flex w-fit items-center rounded-md border border-accent/20 bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
            {project.role}
          </p>
        )}

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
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
          <span className="truncate font-mono text-[11px] text-muted">
            {project.domain}
          </span>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${isGitHub ? "View source on GitHub" : "Visit live site"} for ${project.name}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent-soft hover:text-accent-hover"
          >
            {isGitHub ? "GitHub" : "Visit site"}
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
