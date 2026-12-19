import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Info } from "lucide-react";

import { PROJECTS } from "@/data/portfolio";

import type { ProjectItem } from "@/types/portfolio";

import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";
import { ProjectThumbnail } from "./ProjectThumbnail";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <section id="projects">
      <SectionHeading
        number="03"
        title="FEATURED PROJECTS"
        tag="LIVE SHOWCASE"
      />

      <div className={cn("grid grid-cols-1 gap-4", "md:grid-cols-3")}>
        {PROJECTS.map((project, index) => {
          const opensLiveOnCardClick = project.cardAction === "live";

          return (
            <motion.article
              key={project.id}
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "surface-card group relative flex h-full flex-col gap-3.5 p-4",
                "rounded-2xl border-[#2DD4BF]/25 bg-gradient-to-br",
                "from-[#192229] via-[#171B24] to-[#1D1B18] hover:border-[#2DD4BF]/60",
              )}
            >
              {/* Full-card accessible action overlay */}
              {opensLiveOnCardClick ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live demo in a new tab`}
                  className={cn(
                    "absolute inset-0 z-0 rounded-2xl",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]",
                  )}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(project);
                  }}
                  aria-label={`View details for ${project.title}`}
                  className={cn(
                    "absolute inset-0 z-0 cursor-pointer rounded-2xl",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]",
                  )}
                />
              )}

              {/* Preview thumbnail + pulsing Live Demo badge */}
              <div className="pointer-events-none relative aspect-[16/10] w-full shrink-0">
                <ProjectThumbnail
                  thumbnailSrc={project.thumbnailSrc}
                  thumbnailAlt={project.thumbnailAlt}
                  className="h-full w-full"
                />

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "pointer-events-auto absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5",
                    "rounded-full px-2.5 py-1 font-mono text-[10px]",
                    "font-semibold tracking-[0.08em] uppercase",
                    "backdrop-blur-md transition-colors shadow-lg",
                    "border border-[#2DD4BF]/60 bg-[#111318]/85 text-[#2DD4BF]",
                    "hover:border-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#111318]",
                  )}
                >
                  <span
                    className="relative flex h-1.5 w-1.5"
                    aria-hidden="true"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                  </span>
                  <span>{project.badge}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              {/* Details */}
              <div className="pointer-events-none relative flex min-w-0 flex-1 flex-col gap-3">
                <div>
                  <h3 className="font-display text-[15px] leading-snug font-bold tracking-tight text-[#F8F5F0]">
                    <span className="text-[#FF8A00]">{project.number} /</span>{" "}
                    {project.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85">
                    {project.description}
                  </p>
                </div>

                {/* Tags & actions pinned to bottom */}
                <div className="mt-auto flex flex-col gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={cn(
                          "rounded-full border px-2 py-0.5 font-mono text-[10px]",
                          "border-white/10 bg-white/[0.05] font-medium text-slate-200",
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pointer-events-auto relative z-10 flex flex-wrap items-center gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold",
                        "rounded-full transition-all duration-200 bg-[#2DD4BF] text-[#111318]",
                        "shadow-[0_6px_20px_-6px_rgba(45,212,191,0.55)] hover:-translate-y-0.5 hover:bg-[#52e3d0]",
                      )}
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(project);
                      }}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 border",
                        "rounded-full border-white/15 bg-white/[0.05] text-[#F8F5F0] font-mono text-[11px]",
                        "font-semibold transition-colors hover:border-[#FF8A00]/60 hover:text-[#FF8A00]",
                      )}
                    >
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => {
          setSelectedProject(null);
        }}
      />
    </section>
  );
}
