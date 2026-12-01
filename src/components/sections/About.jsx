"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROFILE_ROWS = [
  { label: "Name", value: "Taha Choudhary" },
  { label: "Location", value: "Mumbai, Maharashtra, India" },
  { label: "Education", value: "AI & Data Science (2025 – 2028)" },
  { label: "Institute", value: "Nexcore Institute of Technology" },
  { label: "Focus", value: "Development, Design & AI" },
];

const CORE_PILLARS = [
  {
    index: "01",
    title: "Frontend Engineering",
    description:
      "Production React & Next.js interfaces with clean architecture, responsive systems, and interactive motion.",
  },
  {
    index: "02",
    title: "UI/UX & Design Systems",
    description:
      "Component libraries, typography scales, and Figma-to-code workflows built for clarity and speed.",
  },
  {
    index: "03",
    title: "AI & Data Science",
    description:
      "Applying machine learning, diagnostic reasoning, and data-driven workflows to real-world products.",
  },
];

const QUICK_STATS = [
  { value: "6+", label: "Projects" },
  { value: "3 yrs", label: "AI & DS" },
  { value: "Mumbai", label: "India" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 border-t border-[rgba(239,233,222,0.09)] px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 reveal-block">
          <SectionHeading
            index="01"
            label="Profile"
            title="A Little About Me"
          />
          <p className="text-sm leading-relaxed text-[#9e978e] max-w-xs">
            AI &amp; Data Science student, Web Developer, and UI/UX Designer in Mumbai.
          </p>
        </div>

        {/* Top Band: Portrait Card + Bio & Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 reveal-block flex flex-col">
            <div className="flex-1 flex flex-col rounded-xl border border-[rgba(239,233,222,0.1)] bg-[#181715] p-3">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-lg bg-[#121110]">
                <Image
                  src={PROFILE.portraitSrc}
                  alt="Portrait of Taha Choudhary"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="grid grid-cols-3 divide-x divide-[rgba(239,233,222,0.08)] pt-4 pb-3">
                {QUICK_STATS.map((stat) => (
                  <div key={stat.label} className="px-3">
                    <p className="font-sans font-medium text-lg text-[#efe9de] leading-none mb-1 tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#9e978e]">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between px-3 pt-3 pb-1 border-t border-[rgba(239,233,222,0.08)]">
                <div className="flex items-center gap-4">
                  <a
                    href={PROFILE.socials.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#9e978e] hover:text-[#efe9de] transition-colors duration-200"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#9e978e] hover:text-[#efe9de] transition-colors duration-200"
                  >
                    LinkedIn <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#d4a373] hover:text-[#efe9de] transition-colors duration-200"
                >
                  Connect <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Bio + Specifications */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10 reveal-block">
            <div className="space-y-5 border-l border-[rgba(239,233,222,0.16)] pl-5 sm:pl-7">
              <p className="text-lg sm:text-xl leading-relaxed text-[#efe9de]">
                {PROFILE.summary[0]}
              </p>
              {PROFILE.summary.slice(1).map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#9e978e]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div>
              <p className="font-mono text-xs text-[#9e978e] mb-3">
                Profile specifications
              </p>
              <dl className="border-t border-[rgba(239,233,222,0.09)]">
                {PROFILE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 border-b border-[rgba(239,233,222,0.09)] flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-xs text-[#9e978e]">{row.label}</dt>
                    <dd className="text-sm text-[#efe9de]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Middle Band: Core Disciplines (Clean Architectural Strip) */}
        <div className="mt-16 pt-12 border-t border-[rgba(239,233,222,0.09)] reveal-block">
          <p className="font-mono text-xs text-[#9e978e] mb-6">
            Core disciplines
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(239,233,222,0.09)] border border-[rgba(239,233,222,0.1)] rounded-xl bg-[#181715]">
            {CORE_PILLARS.map(({ index, title, description }) => (
              <div key={index} className="p-6 flex flex-col gap-3">
                <span className="font-mono text-xs text-[#d4a373] tabular-nums">
                  {index}
                </span>
                <h3 className="font-sans font-medium text-lg text-[#efe9de]">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9e978e]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Band: Education & Academic Background */}
        <div className="mt-14 pt-12 border-t border-[rgba(239,233,222,0.09)] reveal-block">
          <p className="font-mono text-xs text-[#9e978e] mb-6">
            Education &amp; academic background
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROFILE.academicBackground.map((edu) => (
              <div
                key={edu.title}
                className="rounded-xl border border-[rgba(239,233,222,0.1)] bg-[#181715] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className="font-mono text-xs text-[#9e978e] tabular-nums">
                      {edu.period}
                    </span>
                    {edu.logoSrc && (
                      <div className="w-11 h-11 shrink-0 rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#efe9de] p-1.5 flex items-center justify-center overflow-hidden">
                        <Image
                          src={edu.logoSrc}
                          alt={`${edu.institution} logo`}
                          width={44}
                          height={44}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                  <h3 className="font-sans font-medium text-xl text-[#efe9de] leading-snug mb-1.5">
                    {edu.title}
                  </h3>
                  <p className="text-xs text-[#9e978e]">{edu.institution}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#9e978e] pt-4 border-t border-[rgba(239,233,222,0.08)]">
                  {edu.overview}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
