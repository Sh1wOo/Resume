"use client";
import { useNavigationStore } from "@/store/navigationStore";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";

export default function ContentSection() {
  const { activeSection } = useNavigationStore();

  return (
    <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl min-h-96">
      {activeSection === "about" && <AboutSection />}
      {activeSection === "skills" && <SkillsSection />}
      {activeSection === "projects" && <ProjectsSection />}
    </div>
  );
}
