"use client";

import { Code2, Database, PenTool, Terminal } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORY_ICONS = {
  development: (
    <Code2 className="w-4 h-4 text-[#9e978e]" strokeWidth={1.5} aria-hidden="true" />
  ),
  design: (
    <PenTool className="w-4 h-4 text-[#9e978e]" strokeWidth={1.5} aria-hidden="true" />
  ),
  "backend-database": (
    <Database className="w-4 h-4 text-[#9e978e]" strokeWidth={1.5} aria-hidden="true" />
  ),
  "programming-tools": (
    <Terminal className="w-4 h-4 text-[#9e978e]" strokeWidth={1.5} aria-hidden="true" />
  ),
};

function toSentenceCase(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function SkillCategoryCard({ category }) {
  return (
    <div className="skill-category rounded-xl border border-[rgba(239,233,222,0.1)] bg-[#181715] p-6 sm:p-7 flex flex-col transition-colors duration-200 hover:border-[rgba(239,233,222,0.2)]">
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-xs text-[#9e978e] tabular-nums">
          {category.index} / {toSentenceCase(category.subtitle)}
        </span>
        {CATEGORY_ICONS[category.id]}
      </div>

      <h3 className="font-sans font-medium text-2xl tracking-[-0.02em] text-[#efe9de] mb-6">
        {category.title}
      </h3>

      <ul className="divide-y divide-[rgba(239,233,222,0.08)] border-t border-[rgba(239,233,222,0.08)]">
        {category.items.map((item) => (
          <li key={item.name} className="py-3.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm sm:text-base text-[#efe9de]">
                {item.name}
              </span>
              <span className="font-mono text-xs text-[#9e978e] tabular-nums">
                {toSentenceCase(item.level)}
                {typeof item.percent === "number" ? ` · ${item.percent}%` : ""}
              </span>
            </div>

            {typeof item.percent === "number" && (
              <div className="w-full h-[2px] rounded-full bg-[rgba(239,233,222,0.08)] overflow-hidden">
                <div
                  className="h-full bg-[#d4a373]/80"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            )}

            {item.note && (
              <span className="text-xs text-[#9e978e] leading-relaxed">
                {item.note}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  const leftColumn = SKILL_CATEGORIES.filter((_, idx) => idx % 2 === 0);
  const rightColumn = SKILL_CATEGORIES.filter((_, idx) => idx % 2 === 1);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 border-t border-[rgba(239,233,222,0.09)] px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 reveal-block">
          <SectionHeading
            index="03"
            label="Capabilities"
            title="Tools I Work With"
          />
          <p className="text-sm leading-relaxed text-[#9e978e] max-w-xs">
            Languages, frameworks, and design tools used across production projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          <div className="flex flex-col gap-6 lg:gap-8">
            {leftColumn.map((category) => (
              <SkillCategoryCard key={category.id} category={category} />
            ))}
          </div>
          <div className="flex flex-col gap-6 lg:gap-8">
            {rightColumn.map((category) => (
              <SkillCategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
