import { MotionConfig } from "motion/react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FooterBanner } from "./components/FooterBanner";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ArticlesSection } from "./components/ArticlesSection";
import { EducationSection } from "./components/EducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { MeteorsBackground } from "./components/MeteorsBackground";

import { cn } from "@/lib/utils";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="dot-grid-bg relative min-h-screen overflow-x-clip text-[#F8F5F0]">
        <MeteorsBackground count={18} />

        <div className="relative z-10">
          <Navbar />

          <main
            className={cn(
              "mx-auto max-w-[1140px] space-y-12 px-4 pt-2 pb-10",
              "sm:space-y-14 sm:px-6",
              "md:space-y-16",
            )}
          >
            <HeroSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <ArticlesSection />
            <EducationSection />
            <FooterBanner />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
