import Image from "next/image";
import { ArrowUpRight, Figma, Github } from "lucide-react";

function ProjectPreviewVisual({ type, title, number, imageSrc, imageFit = "cover" }) {
  if (imageSrc) {
    return (
      <div className="relative w-full h-full bg-[#181715] overflow-hidden">
        <Image
          src={imageSrc}
          alt={`${title} preview`}
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className={
            imageFit === "contain"
              ? "object-contain p-10 sm:p-14"
              : imageFit === "screenshot"
                ? "object-cover object-center"
                : "object-cover object-top"
          }
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#181715] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between font-mono text-xs text-[#9e978e] tabular-nums">
        <span>Preview</span>
        <span>{number}</span>
      </div>
      <div className="my-auto flex items-center justify-center">
        <span className="font-sans text-sm text-[#9e978e]">{title}</span>
      </div>
      <div className="border-t border-[rgba(239,233,222,0.08)] pt-3 font-mono text-xs text-[#9e978e]">
        {type}
      </div>
    </div>
  );
}

export function ProjectCard({ project, reversed = false }) {
  const hasLinks = Boolean(project.liveUrl || project.githubUrl || project.figmaUrl);
  const categoryLabel =
    project.category.charAt(0) + project.category.slice(1).toLowerCase();

  return (
    <article className="project-card group py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
          <div
            className={`${
              project.imageFit === "screenshot" ? "aspect-[2/1]" : "aspect-[16/10]"
            } rounded-xl border border-[rgba(239,233,222,0.1)] overflow-hidden transition-colors duration-200 group-hover:border-[rgba(239,233,222,0.24)]`}
          >
            <ProjectPreviewVisual
              type={project.previewType}
              title={project.title}
              number={project.number}
              imageSrc={project.imageSrc}
              imageFit={project.imageFit}
            />
          </div>
        </div>

        <div
          className={`lg:col-span-5 flex flex-col justify-between gap-6 ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="font-mono text-xs font-medium text-[#d4a373] tabular-nums">
                {project.number}
              </span>
              <span className="text-[#9e978e]/40 text-xs" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-xs text-[#9e978e] truncate">
                {categoryLabel}
              </span>
            </div>

            <h3 className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.12] text-[#faf8f5] mb-3.5">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-[#9e978e] mb-5">
              {project.description}
            </p>

            <p className="font-mono text-xs text-[#efe9de]/70 leading-relaxed">
              {project.stack.join(" · ")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[rgba(239,233,222,0.09)]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#efe9de] text-[#121110] px-4 py-2 text-xs font-medium hover:bg-[#d4a373] transition-colors duration-200"
              >
                Live project
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            )}
            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                  project.liveUrl
                    ? "border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] hover:border-[rgba(239,233,222,0.28)]"
                    : "bg-[#efe9de] text-[#121110] hover:bg-[#d4a373]"
                }`}
              >
                <Figma className="w-3.5 h-3.5" strokeWidth={1.5} />
                Open in Figma
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] px-4 py-2 text-xs font-medium hover:border-[rgba(239,233,222,0.28)] transition-colors duration-200"
              >
                <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            )}
            {!hasLinks && (
              <span className="font-mono text-xs text-[#9e978e]">
                {project.placeholderNote || "In development"}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
