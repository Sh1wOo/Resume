import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    tech: string[];
    link: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="backdrop-blur-lg bg-white/5 rounded-2xl p-6 border border-white/20 hover:bg-white/10 hover:scale-105 transition-all duration-300 group">
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
        {project.title}
      </h3>
      <p className="text-white/80 mb-4 text-sm">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech, j) => (
          <span
            key={j}
            className="px-3 py-1 bg-white/10 rounded-full text-xs text-purple-200 border border-white/20"
          >
            {tech}
          </span>
        ))}
      </div>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-purple-300 hover:text-purple-200 transition-colors"
      >
        <span className="text-sm font-medium">Посмотреть проект</span>
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}