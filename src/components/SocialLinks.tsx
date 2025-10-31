import { Send, Mail, Download } from "lucide-react";
import { partfolioInfo } from "@/app/variables";

export default function SocialLinks() {
  const icons = {
    telegram: Send,
    email: Mail,
  };

  return (
    <div className="flex gap-4 justify-center md:justify-start">
      {partfolioInfo.socials.map((social, i) => {
        const Icon = icons[social.name as keyof typeof icons];
        return (
          <a
            key={i}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 backdrop-blur-lg bg-white/10 rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 hover:scale-110 transition-all duration-300"
            aria-label={social.name}
          >
            <Icon className="w-5 h-5 text-white" />
          </a>
        );
      })}
      
      <a
        href={partfolioInfo.resumeUrl}
        download
        className="px-6 h-12 backdrop-blur-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center gap-2 border border-white/20 hover:from-purple-500/30 hover:to-pink-500/30 hover:scale-105 transition-all duration-300"
        aria-label="Скачать резюме"
      >
        <Download className="w-5 h-5 text-white" />
        <span className="text-white font-medium">Резюме</span>
      </a>
    </div>
  );
}