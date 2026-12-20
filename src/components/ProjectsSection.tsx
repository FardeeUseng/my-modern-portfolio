import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, ChevronUp, Info } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { MORE_PROJECTS, PROJECTS } from "@/data/portfolio";
import type { ProjectItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { ProjectThumbnail } from "./ProjectThumbnail";
import { ProjectModal } from "./ProjectModal";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  horizontal?: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  horizontal = false,
  onSelect,
}: ProjectCardProps) {
  const opensLiveOnCardClick = project.cardAction === "live";

  return (
    <motion.article
      initial={{ y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "surface-card group relative flex h-full rounded-2xl border-[#2DD4BF]/25 bg-gradient-to-br from-[#192229] via-[#171B24] to-[#1D1B18] p-4 hover:border-[#2DD4BF]/60",
        horizontal ? "flex-col gap-4 md:flex-row md:items-stretch md:gap-5 md:p-5" : "flex-col gap-3.5",
      )}
    >
      {/* Full-card accessible action overlay */}
      {opensLiveOnCardClick ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live demo in a new tab`}
          className="absolute inset-0 z-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
        />
      ) : (
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`View details for ${project.title}`}
          className="absolute inset-0 z-0 cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]"
        />
      )}

      {/* Preview thumbnail + pulsing Live Demo badge */}
      <div
        className={cn(
          "pointer-events-none relative aspect-[16/10] w-full shrink-0",
          horizontal && "md:w-[46%]",
        )}
      >
        <ProjectThumbnail
          thumbnailSrc={project.thumbnailSrc}
          thumbnailAlt={project.thumbnailAlt}
          className="h-full w-full"
        />

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#2DD4BF]/60 bg-[#111318]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#2DD4BF] uppercase shadow-lg backdrop-blur-md transition-colors hover:border-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#111318]"
        >
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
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
          <h3
            className={cn(
              "font-display leading-snug font-bold tracking-tight text-[#F8F5F0]",
              horizontal ? "text-base sm:text-lg" : "text-[15px]",
            )}
          >
            <span className="text-[#FF8A00]">{project.number} /</span>{" "}
            {project.title}
          </h3>

          <p
            className={cn(
              "mt-1.5 leading-relaxed text-slate-300/85",
              horizontal ? "text-xs sm:text-[13.5px]" : "text-xs",
            )}
          >
            {project.description}
          </p>
        </div>

        {/* Tags & actions pinned to bottom */}
        <div className="mt-auto flex flex-col gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] font-medium text-slate-200"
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
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2DD4BF] px-3.5 py-1.5 text-xs font-bold text-[#111318] shadow-[0_6px_20px_-6px_rgba(45,212,191,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#52e3d0]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#F8F5F0] transition-colors hover:border-[#2DD4BF]/60 hover:text-[#2DD4BF]"
              >
                <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#F8F5F0] transition-colors hover:border-[#FF8A00]/60 hover:text-[#FF8A00]"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Details</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [showMore, setShowMore] = useState(false);

  const isSingleExtra = MORE_PROJECTS.length === 1;

  return (
    <section id="projects">
      <SectionHeading
        number="03"
        title="FEATURED PROJECTS"
        tag="LIVE SHOWCASE"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {MORE_PROJECTS.length > 0 && (
        <div className="mt-5">
          <AnimatePresence initial={false}>
            {showMore && (
              <motion.div
                id="more-projects"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  className={cn(
                    "grid grid-cols-1 gap-4 pb-5",
                    !isSingleExtra &&
                      (MORE_PROJECTS.length === 2
                        ? "md:grid-cols-2"
                        : "md:grid-cols-3"),
                  )}
                >
                  {MORE_PROJECTS.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      horizontal={isSingleExtra}
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              aria-expanded={showMore}
              aria-controls="more-projects"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#171A21]/90 px-5 py-2 font-mono text-xs font-semibold text-[#F8F5F0] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF8A00]/60 hover:text-[#FF8A00]"
            >
              <span>
                {showMore
                  ? "Show Less"
                  : `View More Projects (${MORE_PROJECTS.length})`}
              </span>
              {showMore ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
