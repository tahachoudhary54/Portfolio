"use client";

import { useEffect, useRef } from "react";

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function rangeProgress(p, start, end) {
  if (end <= start) return 0;
  return clamp01((p - start) / (end - start));
}

export function HeroContent({ progressRef, isStageVisible }) {
  const headlineWrapRef = useRef(null);
  const tahaRef = useRef(null);
  const choudharyRef = useRef(null);
  const captionRef = useRef(null);
  const percentRef = useRef(null);
  const smoothRef = useRef(0);

  useEffect(() => {
    if (!isStageVisible) return;

    let rafId = 0;
    let lastPercent = -1;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const target = progressRef.current;
      const next = smoothRef.current + (target - smoothRef.current) * 0.12;

      if (Math.abs(next - smoothRef.current) <= 0.0001 && lastPercent !== -1) {
        return;
      }

      smoothRef.current = next;

      const riseT = rangeProgress(next, 0.0, 0.18);
      const splitT = rangeProgress(next, 0.0, 0.9);
      const captionFadeOut = rangeProgress(next, 0.75, 0.92);
      const headlineFadeOut = rangeProgress(next, 0.8, 1.0);

      const headlineOpacity = (0.75 + riseT * 0.25) * (1 - headlineFadeOut);
      const headlineY = (1 - riseT) * 32;
      const splitOffset = splitT * 22;
      const captionOpacity = (0.7 + riseT * 0.3) * (1 - captionFadeOut);

      if (headlineWrapRef.current) {
        headlineWrapRef.current.style.opacity = String(headlineOpacity);
        headlineWrapRef.current.style.transform = `translate3d(0, ${headlineY}px, 0)`;
        headlineWrapRef.current.style.pointerEvents =
          headlineOpacity > 0.1 ? "auto" : "none";
      }
      if (tahaRef.current) {
        tahaRef.current.style.transform = `translate3d(-${splitOffset}vw, 0, 0)`;
      }
      if (choudharyRef.current) {
        choudharyRef.current.style.transform = `translate3d(${splitOffset}vw, 0, 0)`;
      }
      if (captionRef.current) {
        captionRef.current.style.opacity = String(captionOpacity);
      }

      const pct = Math.round(next * 100);
      if (pct !== lastPercent && percentRef.current) {
        lastPercent = pct;
        percentRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [progressRef, isStageVisible]);

  return (
    <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-5 sm:px-8 md:px-12 pointer-events-none select-none">
      <div
        ref={headlineWrapRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center will-change-transform"
        style={{ opacity: 0.75, transform: "translate3d(0, 32px, 0)" }}
      >
        <p className="font-mono text-[10px] sm:text-xs tracking-[0.18em] text-[#8d8b86] mb-4 sm:mb-6">
          TAHA CHOUDHARY — CREATIVE DEVELOPER
        </p>

        <h1 className="w-full overflow-hidden flex flex-col items-center font-sans font-semibold tracking-[-0.03em] leading-[0.9] text-[#f4f1ea] uppercase text-center">
          <span
            ref={tahaRef}
            className="block whitespace-nowrap text-[clamp(2.4rem,10.5vw,9.5rem)] will-change-transform"
          >
            TAHA
          </span>
          <span
            ref={choudharyRef}
            className="block whitespace-nowrap text-[clamp(2.4rem,10.5vw,9.5rem)] will-change-transform"
          >
            CHOUDHARY
          </span>
        </h1>

        <p
          ref={captionRef}
          className="mt-6 sm:mt-8 max-w-md font-mono text-[10px] sm:text-xs tracking-[0.14em] leading-relaxed text-[#8d8b86]"
          style={{ opacity: 0.7 }}
        >
          DESIGNING DIGITAL EXPERIENCES THROUGH CODE, CREATIVITY &amp; TECHNOLOGY.
        </p>
      </div>

      <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#8d8b86] pointer-events-none">
        <span>SELECTED WORK SHOWCASE</span>
        <span ref={percentRef} className="tabular-nums">
          000%
        </span>
      </div>
    </div>
  );
}
