"use client";

import { skillsData, skillCategories } from "@/data/skills-data";
import { skillIcons } from "./skill-icons";
import { cn } from "@/lib/utils";

const categoryColors: Record<string, { border: string; text: string; bg: string }> = {
  frontend: { border: "border-l-blue-500", text: "text-blue-400", bg: "hover:bg-blue-500/10" },
  backend: { border: "border-l-purple-500", text: "text-purple-400", bg: "hover:bg-purple-500/10" },
  ml: { border: "border-l-amber-500", text: "text-amber-400", bg: "hover:bg-amber-500/10" },
  tools: { border: "border-l-emerald-500", text: "text-emerald-400", bg: "hover:bg-emerald-500/10" },
  domain: { border: "border-l-rose-500", text: "text-rose-400", bg: "hover:bg-rose-500/10" },
};

// Skills rated below 3 stay in skills.md for the timeline badges but are left out of this grid.
export function SkillsSection() {
  const groupedSkills = skillsData.filter((skill) => skill.proficiency >= 3).reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, (typeof skillsData)[number][]>
  );

  return (
    <div className="space-y-8 my-12">
      {Object.entries(groupedSkills).map(([category, skills]) => {
        const colors = categoryColors[category] || categoryColors.tools;

        return (
          <div key={category}>
            <h3
              className={cn(
                "font-serif text-xl tracking-tight mb-6 pb-2 border-l-4 pl-3",
                colors.border,
                colors.text
              )}
            >
              {skillCategories[category as keyof typeof skillCategories]}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {skills.map((skill) => {
                const Icon = skillIcons[skill.id];

                return (
                  <div
                    key={skill.id}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg border-l-4 border-r border-t border-b border-border transition-all duration-200",
                      colors.bg,
                      colors.border
                    )}
                  >
                    <Icon className={cn("w-5 h-5 flex-shrink-0", colors.text)} />
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Keep SkillsCloud as alias for backward compatibility
export const SkillsCloud = SkillsSection;
