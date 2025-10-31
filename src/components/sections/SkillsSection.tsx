import { partfolioInfo } from "@/app/variables";
import SkillBar from "../SkillBar";

export default function SkillsSection() {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-6">Навыки</h2>
      <div className="space-y-6">
        {partfolioInfo.skills.map((skill, i) => (
          <SkillBar key={i} skill={skill} />
        ))}
      </div>
    </div>
  );
}
