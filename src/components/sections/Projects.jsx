"use client";

import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 border-t border-[rgba(239,233,222,0.09)] px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 reveal-block">
          <SectionHeading
            index="02"
            label="Selected Work"
            title="Featured Projects"
          />
          <p className="text-sm leading-relaxed text-[#9e978e] max-w-xs">
            Web platforms, interface systems, and AI-driven product work.
          </p>
        </div>

        <div className="divide-y divide-[rgba(239,233,222,0.09)] border-y border-[rgba(239,233,222,0.09)]">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
