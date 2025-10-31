interface SkillBarProps {
  skill: {
    name: string;
    level: number;
  };
}

export default function SkillBar({ skill }: SkillBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-white">
        <span className="font-medium">{skill.name}</span>
        <span className="text-purple-200">{skill.level}%</span>
      </div>
      <div className="h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
    </div>
  );
}