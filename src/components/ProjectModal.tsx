import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Building2, Calendar, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import type { ProjectItem } from "@/types/portfolio";

import { ProjectThumbnail } from "./ProjectThumbnail";

import { cn } from "@/lib/utils";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => {
              e.stopPropagation();
            }}
            className={cn(
              "relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-5",
              "rounded-2xl border border-white/12 bg-[#171A21] shadow-2xl",
              "sm:p-6",
            )}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className={cn(
                "absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center border transition-colors",
                "rounded-full border-white/10 bg-white/5 text-slate-300 hover:bg-white/12 hover:text-white",
              )}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FF8A00] uppercase">
              {project.number} / Project Case Overview
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 pr-10 font-display text-2xl font-bold text-[#F8F5F0]"
            >
              {project.title}
            </h3>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Building2
                  className="h-3.5 w-3.5 text-[#2DD4BF]"
                  aria-hidden="true"
                />
                {project.company} — {project.role}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="h-3.5 w-3.5 text-[#FF8A00]"
                  aria-hidden="true"
                />
                {project.period}
              </span>
            </div>

            <ProjectThumbnail
              thumbnailSrc={project.thumbnailSrc}
              thumbnailAlt={project.thumbnailAlt}
              className="mt-4 aspect-[16/9] w-full"
            />

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {project.longDescription}
            </p>

            <div className="mt-4">
              <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2DD4BF] uppercase">
                Key Contributions
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8A00]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      "rounded-full border px-2.5 py-1 font-mono",
                      "border-white/10 bg-white/5 text-[11px] text-slate-200",
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      "border-white/15 bg-white/5 text-[#F8F5F0] hover:border-[#2DD4BF]/60 hover:text-[#2DD4BF]",
                    )}
                  >
                    <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 opacity-80" aria-hidden="true" />
                  </a>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold",
                      "rounded-full bg-[#FF8A00] text-[#111318] transition-colors hover:bg-[#ff9c24]",
                    )}
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-slate-400">
                    Private / Internal Enterprise System
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
