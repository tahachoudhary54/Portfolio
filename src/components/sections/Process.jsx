"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the problem, research the domain, and clarify what users actually need.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Structure layouts, typography, and interactions with deliberate restraint.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Build fast, responsive interfaces in React and Next.js with clean architecture.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Test real flows, remove friction, and polish details until everything holds together.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative py-20 sm:py-28 border-t border-[rgba(239,233,222,0.09)] px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 reveal-block">
          <SectionHeading
            index="05"
            label="Methodology"
            title="From Idea to Execution"
          />
          <p className="text-sm leading-relaxed text-[#9e978e] max-w-xs">
            A four-stage workflow from initial problem framing to shipped code.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(239,233,222,0.09)] rounded-xl border border-[rgba(239,233,222,0.1)] bg-[#181715]">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="process-step p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4a373] tabular-nums">
                  {step.number}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[rgba(239,233,222,0.22)]"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-sans font-medium text-xl text-[#efe9de] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9e978e]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
