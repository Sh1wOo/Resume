import avatar from "@/../public/photo_2025-10-31 14.18.54.jpeg";
import { Code, Palette, Zap } from "lucide-react";

const partfolioInfo = {
  myFIO: "Никита Яцун",
  myJob: "Full Stack Developer, Software engineer & Designer",
  avatar,
  info: "Создаю современные веб-приложения с фокусом на производительность и пользовательский опыт. Специализируюсь на React, Next.js и современных веб-технологиях.",
  resumeUrl: "/resume.pdf", // Путь к вашему резюме в папке public
  sections: [
    { id: "about", label: "О себе", icon: Code },
    { id: "skills", label: "Навыки", icon: Zap },
    { id: "projects", label: "Проекты", icon: Palette },
  ],
  skills: [
    { name: "React / Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Node.js", level: 85 },
    { name: "UI/UX Design", level: 80 },
    { name: "Three.js", level: 70 },
    { name: "GSAP", level: 40 },
  ],
  projects: [
    {
      title: "Фото Радуга",
      description: "Сайт-визитка для Фото Радуги в городе Бресте",
      tech: ["Next.js", "TypeScript", "Tailwind", "GSAP", "ThreeJS", "PWA"],
      link: "https://raduga.top",
    },
  ],
  socials: [
    { name: "telegram", href: "https://t.me/sh1woo" },
    { name: "email", href: "mailto:Sh1w0o@ya.ru" },
  ]
};

export { partfolioInfo };