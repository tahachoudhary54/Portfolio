"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Figma,
  Github,
  Smartphone,
  X,
} from "lucide-react";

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
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [slideDir, setSlideDir] = useState("next");
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const dialogRef = useRef(null);
  const wheelAccumRef = useRef(0);
  const wheelCooldownRef = useRef(0);
  const wheelResetTimerRef = useRef(null);
  const touchStartXRef = useRef(null);

  const appScreens = Array.isArray(project.appScreens)
    ? project.appScreens.map((screen, idx) =>
        typeof screen === "string"
          ? { src: screen, title: `Screen ${idx + 1}`, caption: "" }
          : {
              src: screen.src,
              title: screen.title || `Screen ${idx + 1}`,
              caption: screen.caption || "",
            }
      )
    : [];
  const hasAppScreens = appScreens.length > 0;
  const hasLinks = Boolean(
    project.liveUrl ||
      project.githubUrl ||
      project.figmaUrl ||
      project.apkUrl ||
      hasAppScreens
  );
  const categoryLabel =
    project.category.charAt(0) + project.category.slice(1).toLowerCase();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (!isGalleryOpen || appScreens.length <= 1) return;

    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        setActiveScreenIdx((idx) => (idx + 1) % appScreens.length);
      } else if (e.key === "ArrowLeft") {
        setActiveScreenIdx(
          (idx) => (idx - 1 + appScreens.length) % appScreens.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isGalleryOpen, appScreens.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isGalleryOpen || appScreens.length <= 1) return;

    const onWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();

      const now = Date.now();
      if (now < wheelCooldownRef.current) return;

      const delta =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      wheelAccumRef.current += delta;

      if (wheelResetTimerRef.current) {
        clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 180);

      const threshold = 55;
      if (Math.abs(wheelAccumRef.current) >= threshold) {
        const goingNext = wheelAccumRef.current > 0;
        wheelAccumRef.current = 0;
        wheelCooldownRef.current = now + 380;

        setSlideDir(goingNext ? "next" : "prev");
        setActiveScreenIdx((idx) =>
          goingNext
            ? (idx + 1) % appScreens.length
            : (idx - 1 + appScreens.length) % appScreens.length
        );
      }
    };

    dialog.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      dialog.removeEventListener("wheel", onWheel);
      if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
    };
  }, [isGalleryOpen, appScreens.length]);

  const openGallery = () => {
    setActiveScreenIdx(0);
    setIsGalleryOpen(true);
    dialogRef.current?.showModal();
  };

  const showPrev = () => {
    setSlideDir("prev");
    setActiveScreenIdx(
      (idx) => (idx - 1 + appScreens.length) % appScreens.length
    );
  };

  const showNext = () => {
    setSlideDir("next");
    setActiveScreenIdx((idx) => (idx + 1) % appScreens.length);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (appScreens.length <= 1 || touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const diff = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(diff) < 36) return;
    if (diff > 0) {
      showNext();
    } else {
      showPrev();
    }
  };

  const activeScreen = appScreens[activeScreenIdx] || null;

  return (
    <article id={project.id} className="project-card group py-10 sm:py-14 scroll-mt-24">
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
                className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-[#efe9de] text-[#121110] px-4 py-2 text-xs font-medium hover:bg-[#d4a373] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,color,transform] duration-200 ease-out"
              >
                Live project
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={1.5} />
              </a>
            )}
            {project.apkUrl && (
              <a
                href={project.apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className={`group/btn inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 ease-out ${
                  project.liveUrl
                    ? "border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] hover:border-[rgba(212,163,115,0.45)] hover:text-[#d4a373]"
                    : "bg-[#efe9de] text-[#121110] hover:bg-[#d4a373]"
                }`}
              >
                <Download className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/btn:translate-y-0.5" strokeWidth={1.5} />
                Download APK
                {project.apkMeta && (
                  <span className="font-mono text-[11px] text-[#9e978e] ml-0.5 tabular-nums">
                    · {project.apkMeta}
                  </span>
                )}
              </a>
            )}
            {hasAppScreens && (
              <button
                type="button"
                onClick={openGallery}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] px-4 py-2 text-xs font-medium hover:border-[rgba(212,163,115,0.45)] hover:text-[#d4a373] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 ease-out"
              >
                <Smartphone className="w-3.5 h-3.5" strokeWidth={1.5} />
                App screens
              </button>
            )}
            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/btn inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 ease-out ${
                  project.liveUrl
                    ? "border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] hover:border-[rgba(212,163,115,0.45)] hover:text-[#d4a373]"
                    : "bg-[#efe9de] text-[#121110] hover:bg-[#d4a373]"
                }`}
              >
                <Figma className="w-3.5 h-3.5" strokeWidth={1.5} />
                Open in Figma
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={1.5} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-1.5 rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] px-4 py-2 text-xs font-medium hover:border-[rgba(212,163,115,0.45)] hover:text-[#d4a373] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 ease-out"
              >
                <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={1.5} />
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

      {hasAppScreens && (
        <dialog
          ref={dialogRef}
          closedby="any"
          aria-labelledby={`app-gallery-title-${project.id}`}
          onClose={() => {
            if (dialogRef.current) dialogRef.current.returnValue = "";
            setIsGalleryOpen(false);
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="app-gallery-dialog w-[min(94vw,860px)] max-h-[92svh] md:max-h-[90vh] overflow-hidden rounded-2xl bg-[#121110] text-[#efe9de] border border-[rgba(239,233,222,0.14)] p-0 m-auto shadow-2xl"
        >
          {isGalleryOpen && activeScreen && (
            <div className="flex flex-col md:grid md:grid-cols-12 max-h-[92svh] md:max-h-[90vh] overflow-y-auto md:overflow-hidden">
              {/* Mobile Top Header (keeps Close button at top on phones) */}
              <div className="flex md:hidden items-center justify-between gap-3 px-4 py-3 border-b border-[rgba(239,233,222,0.08)] bg-[#121110] sticky top-0 z-10">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-[1.5px] bg-[#d4a373] shrink-0" aria-hidden="true" />
                    <p className="font-mono text-[11px] text-[#9e978e] tabular-nums truncate">
                      {project.title} · {String(activeScreenIdx + 1).padStart(2, "0")} /{" "}
                      {String(appScreens.length).padStart(2, "0")}
                    </p>
                  </div>
                </div>
                <form method="dialog">
                  <button
                    type="submit"
                    aria-label="Close app screenshots"
                    className="group/close w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[rgba(239,233,222,0.12)] bg-[#181715] text-[#9e978e] hover:text-[#d4a373] hover:bg-[#1f1d1a] hover:border-[rgba(212,163,115,0.45)] active:scale-90 transition-[color,background-color,border-color,transform] duration-200 ease-out"
                  >
                    <X
                      className="w-4 h-4 transition-transform duration-200 ease-out group-hover/close:rotate-90"
                      strokeWidth={1.5}
                    />
                  </button>
                </form>
              </div>

              {/* Left: Phone Mockup Stage */}
              <div className="md:col-span-6 bg-[#181715] px-4 py-5 md:p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[rgba(239,233,222,0.08)]">
                <div className="relative h-[min(45svh,370px)] md:h-[min(56vh,520px)] aspect-[9/19.5] rounded-[1.75rem] md:rounded-[2rem] border-[5px] md:border-[6px] border-[#0a0a0b] ring-1 ring-[rgba(239,233,222,0.14)] bg-[#0a0a0b] overflow-hidden shadow-2xl">
                  <div
                    key={activeScreen.src}
                    className={`${slideDir === "next" ? "gallery-screen-next" : "gallery-screen-prev"} relative w-full h-full`}
                  >
                    <Image
                      src={activeScreen.src}
                      alt={
                        activeScreen.caption ||
                        `${project.title} — ${activeScreen.title}`
                      }
                      fill
                      sizes="(max-width: 768px) 220px, 280px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Screen Details, Selector & APK Action */}
              <div className="md:col-span-6 flex flex-col justify-between p-4 sm:p-5 md:p-7 gap-4 md:gap-5 md:overflow-y-auto">
                <div>
                  {/* Desktop Header */}
                  <div className="hidden md:flex items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-4 h-[1.5px] bg-[#d4a373]" aria-hidden="true" />
                        <p className="font-mono text-xs text-[#9e978e] tabular-nums">
                          Android app · {String(activeScreenIdx + 1).padStart(2, "0")} /{" "}
                          {String(appScreens.length).padStart(2, "0")}
                        </p>
                      </div>
                      <h4
                        id={`app-gallery-title-${project.id}`}
                        className="font-sans font-semibold text-2xl tracking-[-0.02em] text-[#faf8f5]"
                      >
                        {project.title}
                      </h4>
                    </div>

                    <form method="dialog">
                      <button
                        type="submit"
                        aria-label="Close app screenshots"
                        className="group/close w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[rgba(239,233,222,0.12)] bg-[#181715] text-[#9e978e] hover:text-[#d4a373] hover:bg-[#1f1d1a] hover:border-[rgba(212,163,115,0.45)] active:scale-90 transition-[color,background-color,border-color,transform] duration-200 ease-out focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#d4a373]"
                      >
                        <X
                          className="w-4 h-4 transition-transform duration-200 ease-out group-hover/close:rotate-90"
                          strokeWidth={1.5}
                        />
                      </button>
                    </form>
                  </div>

                  {/* Active Screen Caption */}
                  <div
                    key={`meta-${activeScreen.src}`}
                    className="gallery-screen-enter mb-4 md:mb-6"
                  >
                    <p className="text-sm font-medium text-[#efe9de] mb-1">
                      {activeScreen.title}
                    </p>
                    {activeScreen.caption && (
                      <p className="text-xs sm:text-sm leading-relaxed text-[#9e978e]">
                        {activeScreen.caption}
                      </p>
                    )}
                  </div>

                  {/* Mobile Compact Horizontal Thumbnail Strip */}
                  {appScreens.length > 1 && (
                    <div className="grid grid-cols-4 gap-2 md:hidden">
                      {appScreens.map((screen, idx) => {
                        const isActive = idx === activeScreenIdx;
                        return (
                          <button
                            key={screen.src}
                            type="button"
                            onClick={() => {
                              setSlideDir(idx >= activeScreenIdx ? "next" : "prev");
                              setActiveScreenIdx(idx);
                            }}
                            aria-label={`View ${screen.title}`}
                            className={`relative aspect-[9/14] rounded-lg overflow-hidden border transition-colors duration-200 ${
                              isActive
                                ? "border-[#d4a373] ring-1 ring-[#d4a373]/40"
                                : "border-[rgba(239,233,222,0.12)] opacity-55 hover:opacity-90"
                            }`}
                          >
                            <Image
                              src={screen.src}
                              alt=""
                              fill
                              sizes="72px"
                              className="object-cover object-top"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Desktop Screen Selector List */}
                  {appScreens.length > 1 && (
                    <div className="hidden md:block space-y-1.5">
                      {appScreens.map((screen, idx) => {
                        const isActive = idx === activeScreenIdx;
                        return (
                          <button
                            key={screen.src}
                            type="button"
                            onClick={() => {
                              setSlideDir(idx >= activeScreenIdx ? "next" : "prev");
                              setActiveScreenIdx(idx);
                            }}
                            className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-left border transition-colors duration-200 ${
                              isActive
                                ? "bg-[#181715] border-[rgba(212,163,115,0.45)] text-[#efe9de]"
                                : "bg-transparent border-transparent text-[#9e978e] hover:bg-[#181715]/60 hover:text-[#efe9de]"
                            }`}
                          >
                            <span className="relative w-7 h-10 rounded overflow-hidden border border-[rgba(239,233,222,0.12)] bg-[#0a0a0b] shrink-0">
                              <Image
                                src={screen.src}
                                alt=""
                                fill
                                sizes="28px"
                                className="object-cover object-top"
                              />
                            </span>
                            <span className="flex-1 min-w-0">
                              <span className="block text-xs font-medium truncate">
                                {screen.title}
                              </span>
                            </span>
                            <span
                              className={`font-mono text-[11px] tabular-nums ${
                                isActive ? "text-[#d4a373]" : "text-[#9e978e]/60"
                              }`}
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Bottom Navigation + Download */}
                <div className="pt-3.5 md:pt-4 border-t border-[rgba(239,233,222,0.09)] flex items-center justify-between gap-2.5">
                  {appScreens.length > 1 ? (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={showPrev}
                        aria-label="Previous screenshot"
                        className="group/prev w-9 h-9 md:w-8 md:h-8 inline-flex items-center justify-center rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] hover:border-[rgba(212,163,115,0.45)] hover:text-[#d4a373] active:scale-95 transition-[border-color,color,transform] duration-200 ease-out"
                      >
                        <ChevronLeft className="w-4 h-4 transition-transform duration-200 ease-out group-hover/prev:-translate-x-0.5" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={showNext}
                        aria-label="Next screenshot"
                        className="group/next w-9 h-9 md:w-8 md:h-8 inline-flex items-center justify-center rounded-lg border border-[rgba(239,233,222,0.14)] bg-[#181715] text-[#efe9de] hover:border-[rgba(212,163,115,0.45)] hover:text-[#d4a373] active:scale-95 transition-[border-color,color,transform] duration-200 ease-out"
                      >
                        <ChevronRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover/next:translate-x-0.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  ) : (
                    <span />
                  )}

                  {project.apkUrl && (
                    <a
                      href={project.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="group/btn inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#efe9de] text-[#121110] px-3.5 sm:px-4 py-2.5 md:py-2 text-xs font-medium hover:bg-[#d4a373] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,color,transform] duration-200 ease-out whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ease-out group-hover/btn:translate-y-0.5" strokeWidth={1.5} />
                      <span>Download APK</span>
                      {project.apkMeta && (
                        <span className="hidden sm:inline font-mono text-[11px] opacity-70 tabular-nums">
                          · {project.apkMeta}
                        </span>
                      )}
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </dialog>
      )}
    </article>
  );
}
