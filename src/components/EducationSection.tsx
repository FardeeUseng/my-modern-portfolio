import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";

import { EDUCATIONS } from "@/data/portfolio";

import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

export function EducationSection() {
  return (
    <section id="education">
      <SectionHeading number="06" title="EDUCATION" tag="ACADEMIC BACKGROUND" />

      <div className={cn("grid grid-cols-1 gap-4", "md:grid-cols-2")}>
        {EDUCATIONS.map((edu, index) => (
          <motion.article
            key={edu.id}
            initial={{ y: 10 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.4,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="surface-card flex items-start gap-4 rounded-2xl p-5"
          >
            <div
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center border",
                "rounded-xl border-[#2DD4BF]/25 bg-[#2DD4BF]/10 text-[#2DD4BF]",
              )}
            >
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <p className="font-mono text-xs font-medium text-[#2DD4BF]">
                {edu.period}
              </p>
              <h3
                className={cn(
                  "mt-1 font-display text-sm leading-snug font-bold text-[#F8F5F0]",
                  "sm:text-[15px]",
                )}
              >
                {edu.title}
              </h3>
              <p className="mt-1 text-xs text-slate-300/85">
                {edu.institution} · {edu.details}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
