import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";

import { MEDIUM_PROFILE_URL } from "@/data/portfolio";

import { useMediumArticles } from "@/hooks/useMediumArticles";

import { SectionHeading } from "./SectionHeading";

import { cn } from "@/lib/utils";

export function ArticlesSection() {
  const { articles } = useMediumArticles();

  return (
    <section id="articles">
      <SectionHeading
        number="05"
        title="ARTICLES"
        action={
          <a
            href={MEDIUM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold",
              "tracking-[0.06em] text-[#FF8A00] transition-colors hover:text-[#ffaa40]",
            )}
          >
            <span>View all on Medium</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {articles.map((article, index) => (
          <motion.article
            key={article.id}
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.4,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="surface-card group flex h-full flex-col rounded-2xl p-5"
          >
            {/* Date & reading time */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px]">
              <span className="font-medium text-[#2DD4BF]">
                {article.publishedAt}
              </span>
              <span className="text-slate-600" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {article.readingTime}
              </span>
            </div>

            {/* Title */}
            <h3
              className={cn(
                "mt-3 font-display text-[15px] leading-snug transition-colors duration-200",
                "font-bold text-[#F8F5F0] group-hover:text-[#FF8A00]",
                "sm:text-base",
              )}
            >
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus:outline-none focus-visible:underline"
              >
                {article.title}
              </a>
            </h3>

            {/* 2-line excerpt */}
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300/85">
              {article.excerpt}
            </p>

            {/* Footer: tags + CTA */}
            <div className="mt-auto flex flex-col gap-3 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                      "font-medium text-slate-300 border-white/10 bg-white/[0.04]",
                      "transition-colors group-hover:border-[#2DD4BF]/30 group-hover:text-[#2DD4BF]",
                    )}
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex w-fit items-center gap-1 font-mono text-[11px]",
                  "font-semibold text-[#FF8A00] transition-colors hover:text-[#ffaa40]",
                )}
              >
                <span>Read on Medium</span>
                <ArrowUpRight
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                  )}
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
