"use client";
import { useNavigationStore } from "@/store/navigationStore";
import { partfolioInfo } from "@/app/variables";

export default function Navigation() {
  const { activeSection, setActiveSection } = useNavigationStore();

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex backdrop-blur-xl bg-white/10 rounded-2xl p-2 mb-8 border border-white/20 shadow-xl gap-2">
        {partfolioInfo.sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex-1 py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
              activeSection === section.id
                ? "bg-white/20 text-white shadow-lg"
                : "text-white/70 hover:text-white hover:bg-white/5"
            }`}
          >
            <section.icon className="w-5 h-5" />
            <span className="font-medium">{section.label}</span>
          </button>
        ))}
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden backdrop-blur-xl bg-white/10 rounded-2xl p-2 mb-8 border border-white/20 shadow-xl">
        <div className="grid grid-cols-3 gap-2">
          {partfolioInfo.sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`py-4 px-3 rounded-xl transition-all duration-300 flex flex-col items-center justify-center gap-2 ${
                activeSection === section.id
                  ? "bg-white/20 text-white shadow-lg scale-105"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <section.icon className="w-6 h-6" />
              <span className="font-medium text-xs">{section.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}