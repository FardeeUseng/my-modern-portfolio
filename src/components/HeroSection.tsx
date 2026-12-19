import { motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";

import {
  RESUME_PATH,
  HERO_AVATAR_PATH,
  RESUME_DOWNLOAD_NAME,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section
      id="about"
      className={cn(
        "grid items-center gap-10 pt-8 pb-6",
        "md:grid-cols-12 md:gap-8 md:pt-12",
      )}
    >
      {/* Left column: Intro & CTAs */}
      <motion.div
        initial={{ y: 14 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-7"
      >
        {/* Status pill */}
        <div
          className={cn(
            "mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-[11px]",
            "rounded-full border border-white/10 bg-[#1B1F27]/90 font-medium text-slate-300",
          )}
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2DD4BF] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2DD4BF]" />
          </span>
          <span>status: available_for_work</span>
        </div>

        {/* Display headline with hand-drawn amber circle + teal arrow + star */}
        <h1
          className={cn(
            "font-display text-[34px] leading-[1.08] font-extrabold tracking-tight text-[#F8F5F0] uppercase",
            "sm:text-5xl",
            "lg:text-[56px]",
          )}
        >
          <span className="relative inline-flex items-center gap-3">
            <span>HI, I&apos;M</span>
            {/* Hand-drawn teal curved arrow */}
            <svg
              viewBox="0 0 64 52"
              fill="none"
              className={cn(
                "hidden h-9 w-11 translate-y-1 text-[#2DD4BF]",
                "sm:inline-block",
              )}
              aria-hidden="true"
            >
              <path
                d="M6 12C22 2 44 8 42 30C41 37 36 42 33 45"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M27 36L33 46L44 41"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <br />
          <span className="relative mt-1 inline-flex flex-wrap items-baseline gap-x-5">
            <span className="relative inline-block whitespace-nowrap px-1">
              <span className="relative z-10">FARDEE</span>
              {/* Hand-drawn amber oval circle accent */}
              <svg
                viewBox="0 0 260 90"
                fill="none"
                preserveAspectRatio="none"
                className={cn(
                  "pointer-events-none absolute -inset-x-3.5 -inset-y-2 z-0",
                  "h-[calc(100%+16px)] w-[calc(100%+28px)] text-[#FF8A00]",
                )}
                aria-hidden="true"
              >
                <path
                  d="M24 21C62 4 190 3 234 21C255 30 256 58 224 72C182 88 60 85 24 68C3 58 5 30 38 17C78 2 174 4 218 15"
                  stroke="currentColor"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="relative inline-flex items-start">
              <span>USENG</span>
              {/* Hand-drawn amber star doodle */}
              <svg
                viewBox="0 0 36 36"
                fill="none"
                className="ml-2 -translate-y-2 h-6 w-6 text-[#FF8A00] sm:h-7 sm:w-7"
                aria-hidden="true"
              >
                <path
                  d="M18 3L21.8 13.4L33 14L24.2 20.8L27.2 31.8L18 25.2L8.8 31.8L11.8 20.8L3 14L14.2 13.4L18 3Z"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        </h1>

        <p
          className={cn(
            "mt-5 font-display text-base font-semibold text-[#2DD4BF]",
            "sm:text-lg",
          )}
        >
          Front-End Developer — 4 Years Experience
        </p>

        <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
          Front-End Developer specializing in React and Next.js. Experienced in
          building and maintaining production-grade web applications in
          fast-paced environments. Focuses on writing clean, maintainable code,
          optimizing frontend performance, and delivering intuitive user
          experiences.
        </p>

        {/* Action buttons */}
        <div className="mt-7 flex flex-wrap items-center gap-3.5">
          <a
            href="#experience"
            className={cn(
              "inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold",
              "rounded-full bg-[#FF8A00] text-[#111318] transition-all duration-200",
              "shadow-[0_8px_24px_-6px_rgba(255,138,0,0.65)] hover:-translate-y-0.5 hover:bg-[#ff9c24]",
            )}
          >
            <span>Explore Experience</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={RESUME_PATH}
            download={RESUME_DOWNLOAD_NAME}
            className={cn(
              "inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold",
              "rounded-full bg-[#2DD4BF] text-[#111318] transition-all duration-200",
              "shadow-[0_8px_24px_-6px_rgba(45,212,191,0.55)] hover:-translate-y-0.5 hover:bg-[#52e3d0]",
            )}
          >
            <span>Download CV</span>
            <Download className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Right column: Avatar frame */}
      <motion.div
        initial={{ y: 14, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-5"
      >
        <div
          className={cn(
            "group relative mx-auto max-w-[380px] overflow-hidden p-3 border",
            "rounded-[24px] border-white/10 bg-[#171B24] transition-all duration-300",
            "shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] hover:border-[#2DD4BF]/35",
          )}
        >
          {/* Subtle internal ambient glows */}
          <div
            className={cn(
              "pointer-events-none absolute -top-12 -left-12 h-44 w-44",
              "rounded-full bg-[#2DD4BF]/12 blur-3xl",
            )}
            aria-hidden="true"
          />
          <div
            className={cn(
              "pointer-events-none absolute -right-10 -bottom-12 h-48 w-48",
              "rounded-full bg-[#FF8A00]/14 blur-3xl",
            )}
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[18px] bg-[#131720]">
            <img
              src={HERO_AVATAR_PATH}
              alt="Illustrated avatar of Fardee Useng coding on a laptop"
              className={cn(
                "aspect-square w-full object-contain pt-3",
                "transition-transform duration-500 group-hover:scale-[1.03]",
              )}
            />

            <div
              className={cn(
                "pointer-events-none absolute right-3 bottom-3",
                "rounded-md border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em]",
                "border-white/12 bg-[#111318]/80 text-slate-300 backdrop-blur-md",
              )}
            >
              USER_DEV // FARDEE
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
