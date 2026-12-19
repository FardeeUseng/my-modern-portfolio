import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";

import { NAV_LINKS, RESUME_DOWNLOAD_NAME, RESUME_PATH } from "@/data/portfolio";

import { cn } from "@/lib/utils";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 120) {
        setActiveId("about");

        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

      if (nearBottom) {
        setActiveId(NAV_LINKS[NAV_LINKS.length - 1].id);

        return;
      }

      let current = NAV_LINKS[0].id;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = link.id;
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header className={cn("sticky top-0 z-50 px-4 pt-4", "sm:px-6")}>
      <div className="mx-auto max-w-[1140px]">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex items-center justify-between gap-4 px-4 py-2.5",
            "rounded-full border border-white/10 bg-[#171A21]/85",
            "shadow-[0_12px_36px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl",
            "sm:px-5",
          )}
        >
          {/* Brand */}
          <a
            href="#about"
            className={cn(
              "flex shrink-0 items-center gap-2 font-mono text-sm",
              "font-semibold tracking-tight text-[#F8F5F0] transition-opacity hover:opacity-90",
            )}
          >
            <span>fardee.dev</span>
            <span
              className="h-2 w-2 rounded-full bg-[#2DD4BF] shadow-[0_0_10px_rgba(45,212,191,0.75)]"
              aria-hidden="true"
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200",
                      isActive && "bg-white/10 text-[#F8F5F0]",
                      !isActive &&
                        "text-slate-400 hover:bg-white/5 hover:text-[#F8F5F0]",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA actions */}
          <div className={cn("hidden shrink-0 items-center gap-2", "sm:flex")}>
            <a
              href={RESUME_PATH}
              download={RESUME_DOWNLOAD_NAME}
              className={cn(
                "inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs border",
                "rounded-full border-[#2DD4BF]/50 bg-[#2DD4BF]/8 font-semibold",
                "text-[#2DD4BF] transition-all duration-200 hover:border-[#2DD4BF] hover:bg-[#2DD4BF]/18",
              )}
            >
              <span>Download CV</span>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className={cn(
                "inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold",
                "rounded-full bg-[#FF8A00] text-[#111318] transition-all duration-200",
                "shadow-[0_0_18px_-4px_rgba(255,138,0,0.65)] hover:-translate-y-0.5 hover:bg-[#ff9c24]",
              )}
            >
              <span>Say Hi</span>
              <span aria-hidden="true">👋</span>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center border",
              "rounded-full border-white/10 bg-white/5 text-[#F8F5F0] transition-colors hover:bg-white/10",
              "lg:hidden",
            )}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div
            className={cn(
              "mt-2 rounded-2xl border border-white/10 bg-[#171A21]/95 p-3 shadow-2xl backdrop-blur-xl",
              "lg:hidden",
            )}
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => {
                        setMobileOpen(false);
                      }}
                      className={cn(
                        "block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                        isActive && "bg-white/10 text-[#F8F5F0]",
                        !isActive &&
                          "text-slate-400 hover:bg-white/5 hover:text-[#F8F5F0]",
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div
              className={cn(
                "mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3",
                "sm:hidden",
              )}
            >
              <a
                href={RESUME_PATH}
                download={RESUME_DOWNLOAD_NAME}
                onClick={() => {
                  setMobileOpen(false);
                }}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-1.5 px-3.5 py-2 text-xs border",
                  "rounded-full border-[#2DD4BF]/50 bg-[#2DD4BF]/10 font-semibold text-[#2DD4BF]",
                )}
              >
                <span>Download CV</span>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                onClick={() => {
                  setMobileOpen(false);
                }}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-1.5 px-4 py-2",
                  "rounded-full bg-[#FF8A00] text-xs font-bold text-[#111318]",
                )}
              >
                <span>Say Hi</span>
                <span aria-hidden="true">👋</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
