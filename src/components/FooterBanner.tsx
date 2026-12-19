import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaMedium } from "react-icons/fa6";

import type { SocialLinkItem } from "@/types/portfolio";

import {
  SOCIAL_LINKS,
  CONTACT_ITEMS,
  HERO_AVATAR_PATH,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

function SocialIcon({ iconKey }: { iconKey: SocialLinkItem["iconKey"] }) {
  if (iconKey === "github") {
    return <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />;
  }

  if (iconKey === "linkedin") {
    return <FaLinkedin className="h-3.5 w-3.5" aria-hidden="true" />;
  }

  return <FaMedium className="h-3.5 w-3.5" aria-hidden="true" />;
}

export function FooterBanner() {
  return (
    <footer id="contact" className="pt-2 pb-4">
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative overflow-hidden p-6 rounded-[22px] border",
          "border-[#FF8A00]/35 bg-gradient-to-r from-[#3A240B] via-[#4A2E0E] to-[#3B250C]",
          "shadow-[0_20px_50px_-20px_rgba(255,138,0,0.28)]",
          "sm:p-7",
        )}
      >
        {/* Ambient highlight */}
        <div
          className={cn(
            "pointer-events-none absolute -top-16 left-1/3 h-40 w-80",
            "rounded-full bg-[#FF8A00]/20 blur-3xl",
          )}
          aria-hidden="true"
        />

        <div
          className={cn(
            "relative flex flex-col items-start justify-between gap-6",
            "lg:flex-row lg:items-center",
          )}
        >
          {/* Left: Avatar + Heading + Contact line */}
          <div
            className={cn(
              "flex flex-col items-start gap-4",
              "sm:flex-row sm:items-center",
            )}
          >
            <div
              className={cn(
                "h-14 w-14 shrink-0 overflow-hidden border-2",
                "rounded-full border-[#FF8A00]/75 bg-[#1B1F27] shadow-lg",
              )}
            >
              <img
                src={HERO_AVATAR_PATH}
                alt="Fardee Useng avatar"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div>
              <h2
                className={cn(
                  "font-display text-2xl font-extrabold tracking-tight text-[#F8F5F0] uppercase",
                  "sm:text-[28px]",
                )}
              >
                LET&apos;S CONNECT!
              </h2>

              <div
                className={cn(
                  "mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#F8F5F0]/85",
                  "sm:text-[13px]",
                )}
              >
                {CONTACT_ITEMS.map((item, idx) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-2"
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        className="transition-colors hover:text-[#FF8A00] hover:underline"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                    {idx < CONTACT_ITEMS.length - 1 && (
                      <span className="text-[#FF8A00]/75" aria-hidden="true">
                        •
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Social pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-1.5 px-4 py-2 text-xs",
                  "rounded-full border border-[#F8F5F0]/22 bg-[#1A140E]/65",
                  "font-semibold text-[#F8F5F0] backdrop-blur-sm transition-all duration-200",
                  "hover:-translate-y-0.5 hover:border-[#FF8A00] hover:bg-[#FF8A00] hover:text-[#111318]",
                )}
              >
                <SocialIcon iconKey={link.iconKey} />
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-80"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      <div
        className={cn(
          "mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center",
          "font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase",
        )}
      >
        <span>© 2026 Fardee Useng</span>
        <span aria-hidden="true">•</span>
        <span>All Rights Reserved</span>
        <span aria-hidden="true">•</span>
        <span>Built with React &amp; Vite</span>
      </div>
    </footer>
  );
}
