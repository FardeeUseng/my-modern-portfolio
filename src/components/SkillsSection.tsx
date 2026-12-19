import { motion } from "motion/react";

import type { CSSProperties } from "react";

import { SKILL_CATEGORIES } from "@/data/portfolio";

import { SkillIcon } from "./SkillIcons";
import { SectionHeading } from "./SectionHeading";

import { cn } from "@/lib/utils";

export function SkillsSection() {
  const rowLayoutClasses: Record<string, string> = {
    languages: "lg:col-span-5",
    frameworks: "lg:col-span-3",
    "state-data": "lg:col-span-4",
    "ui-styling": "lg:col-span-5",
    "form-validation": "lg:col-span-3",
    tools: "lg:col-span-4",
  };

  return (
    <section id="skills">
      <SectionHeading number="02" title="TECHNICAL SKILLS" tag="TECH MATRIX" />

      <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2 lg:grid-cols-12">
        {SKILL_CATEGORIES.map((category, catIndex) => (
          <motion.div
            key={category.id}
            initial={{ y: 10 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.38,
              delay: catIndex * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={rowLayoutClasses[category.id] ?? "lg:col-span-4"}
          >
            <h3 className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
              {category.label}
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {category.items.map((skill) => {
                const badgeStyle: CSSProperties = {
                  backgroundColor: skill.bgColor,
                  color: skill.textColor,
                  ["--badge-glow" as string]: skill.glowColor,
                };

                return (
                  <span
                    key={skill.name}
                    style={badgeStyle}
                    className={cn(
                      "skill-badge inline-flex items-center gap-1.5 px-2.5 py-1",
                      "rounded-lg text-[11.5px] font-bold tracking-tight shadow-sm select-none",
                    )}
                  >
                    <SkillIcon
                      iconKey={skill.iconKey}
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span>{skill.name}</span>
                  </span>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
