import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  title: string;
  tag?: string;
  action?: ReactNode;
}

export function SectionHeading({
  number,
  title,
  tag,
  action,
}: SectionHeadingProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
      <h2
        className={cn(
          "font-display text-xl font-bold tracking-tight text-[#F8F5F0]",
          "sm:text-2xl",
        )}
      >
        <span className="text-[#FF8A00]">{number}</span>{" "}
        <span className="text-[#6B7280]">/</span> {title}
      </h2>
      {action ? (
        action
      ) : tag ? (
        <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#2DD4BF]/85 uppercase">
          [ {tag} ]
        </span>
      ) : null}
    </div>
  );
}
