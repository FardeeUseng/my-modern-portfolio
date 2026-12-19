import { motion } from "motion/react";

import { EXPERIENCES } from "@/data/portfolio";

import { SectionHeading } from "./SectionHeading";

import { cn } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <section id="experience">
      <SectionHeading
        number="04"
        title="WORK EXPERIENCE"
        tag="CAREER TIMELINE"
      />

      <div className={cn("relative pl-6", "sm:pl-8")}>
        {/* Vertical timeline rail */}
        <div
          className={cn(
            "absolute top-5 bottom-5 left-[7px] w-[2px] rounded-full",
            "bg-gradient-to-b from-[#2DD4BF] via-[#2DD4BF]/40 to-white/10",
            "sm:left-[9px]",
          )}
          aria-hidden="true"
        />

        <div className="space-y-3.5">
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ x: -8 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface-card relative rounded-2xl px-5 py-4"
            >
              {/* Mint teal timeline dot */}
              <span
                className={cn(
                  "absolute top-6 -left-[22px] h-3 w-3 border-2",
                  "rounded-full border-[#111318] bg-[#2DD4BF]",
                  "shadow-[0_0_12px_rgba(45,212,191,0.75)]",
                  "sm:-left-[28px] sm:h-3.5 sm:w-3.5",
                )}
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-mono text-xs font-medium text-[#2DD4BF]">
                  {exp.period}
                </span>
                <span className="text-slate-600" aria-hidden="true">
                  |
                </span>
                <h3
                  className={cn(
                    "font-display text-sm font-bold text-[#F8F5F0]",
                    "sm:text-[15px]",
                  )}
                >
                  {exp.role}{" "}
                  <span className="font-medium text-slate-400">—</span>{" "}
                  <span className="text-[#F8F5F0]">{exp.company}</span>
                </h3>
                {exp.badge && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-mono text-[10px] font-medium",
                      "text-[#FF8A00] border border-[#FF8A00]/35 bg-[#FF8A00]/10",
                    )}
                  >
                    {exp.badge}
                  </span>
                )}
              </div>

              <ul
                className={cn(
                  "mt-2 space-y-1 text-xs leading-relaxed text-slate-300/85",
                  "sm:text-[13px]",
                )}
              >
                {exp.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2DD4BF]/85"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
