import {
  Brain,
  HouseHeart,
  SquareUser,
  SquareChartGantt,
  BriefcaseBusiness,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Dock, DockIcon } from "@/components/ui/dock";

export default function Header() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5, // section ปรากฏอย่างน้อย 50% ถึงจะ active
      }
    );

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { href: "#home", label: "Home", icon: <HouseHeart />, active: true },
    { href: "#about", label: "About", icon: <SquareUser /> },
    { href: "#skills", label: "Skills", icon: <Brain /> },
    {
      href: "#work-expereince",
      label: "Work",
      icon: <BriefcaseBusiness />,
    },
    { href: "#projects", label: "Projects", icon: <SquareChartGantt /> },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between py-8">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 text-white">
            <svg
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                clipRule="evenodd"
                d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white">FARDEE USENG</h2>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-white",
                activeId === link.href.replace("#", "")
                  ? "text-white"
                  : "text-gray-400"
              )}
            >
              {link.label}
              {activeId === link.href.replace("#", "") && (
                <div className="w-5 h-0.5 bg-white mt-1 mx-auto" />
              )}
            </a>
          ))}
        </nav>
      </header>

      {/* Mobile Menu */}
      <div className="md:hidden fixed bottom-0 left-0 w-full flex justify-center pb-4 z-50">
        <Dock direction="middle">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              <DockIcon
                className={cn(
                  "transition-colors hover:text-white",
                  activeId === link.href.replace("#", "")
                    ? "text-red-400"
                    : "text-white"
                )}
              >
                {link.icon}
              </DockIcon>
            </a>
          ))}
        </Dock>
      </div>
    </>
  );
}
