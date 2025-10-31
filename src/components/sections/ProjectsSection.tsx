import { partfolioInfo } from "@/app/variables";
import ProjectCard from "../ProjectCard";
export default function ProjectsSection() {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-6">Проекты</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {partfolioInfo.projects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </div>
  );
}
