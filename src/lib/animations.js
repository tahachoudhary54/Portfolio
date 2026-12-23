"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initPortfolioMotion() {
  if (typeof window === "undefined") return () => {};

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) return () => {};

  const isMobile = window.innerWidth < 768;
  const sideOffset = isMobile ? 20 : 48;
  const upOffset = isMobile ? 24 : 42;
  const tiltY = isMobile ? 3 : 6;
  const tiltX = isMobile ? 4 : 7;

  gsap.config({ force3D: true });
  ScrollTrigger.config({
    limitCallbacks: true,
    ignoreMobileResize: true,
  });

  const ctx = gsap.context(() => {
    // Section headers & content blocks: gentle scrubbed 3D rise from below
    gsap.utils.toArray(".reveal-block").forEach((el) => {
      const isNearBottom = Boolean(el.closest("#process, #contact"));
      gsap.fromTo(
        el,
        {
          y: isNearBottom ? 24 : upOffset,
          rotateX: isNearBottom ? -4 : -tiltX,
          scale: 0.97,
          opacity: 0.2,
          transformPerspective: 1200,
          transformOrigin: "50% 100%",
        },
        {
          y: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 96%",
            end: isNearBottom ? "bottom 96%" : "top 68%",
            scrub: 0.65,
          },
        }
      );
    });

    // Project cards: alternating left/right scrubbed 3D entrance that settles flat
    gsap.utils.toArray(".project-card").forEach((card, idx) => {
      const fromLeft = idx % 2 === 0;
      gsap.fromTo(
        card,
        {
          x: fromLeft ? -sideOffset : sideOffset,
          y: 26,
          rotateY: fromLeft ? tiltY : -tiltY,
          scale: 0.965,
          opacity: 0.15,
          transformPerspective: 1400,
          transformOrigin: fromLeft ? "0% 50%" : "100% 50%",
        },
        {
          x: 0,
          y: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 96%",
            end: "top 58%",
            scrub: 0.85,
          },
        }
      );
    });

    // Skill cards: paired left/right scrubbed 3D entrance
    gsap.utils.toArray(".skill-category").forEach((card, idx) => {
      const fromLeft = idx < 2;
      gsap.fromTo(
        card,
        {
          x: fromLeft ? -sideOffset * 0.75 : sideOffset * 0.75,
          y: 22,
          rotateY: fromLeft ? tiltY * 0.75 : -tiltY * 0.75,
          scale: 0.97,
          opacity: 0.18,
          transformPerspective: 1200,
          transformOrigin: fromLeft ? "0% 50%" : "100% 50%",
        },
        {
          x: 0,
          y: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 96%",
            end: "top 64%",
            scrub: 0.75,
          },
        }
      );
    });

    // Achievement rows: subtle scrubbed 3D swing from the left timeline rail
    gsap.utils.toArray(".achievement-item").forEach((item) => {
      gsap.fromTo(
        item,
        {
          x: -sideOffset * 0.55,
          rotateY: tiltY * 0.65,
          opacity: 0.2,
          transformPerspective: 1200,
          transformOrigin: "0% 50%",
        },
        {
          x: 0,
          rotateY: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 96%",
            end: "top 68%",
            scrub: 0.65,
          },
        }
      );
    });

    // Process steps: subtle scrubbed 3D flip-up from below
    gsap.utils.toArray(".process-step").forEach((step, idx) => {
      gsap.fromTo(
        step,
        {
          y: 22 + idx * 4,
          rotateX: -5,
          opacity: 0.2,
          transformPerspective: 1200,
          transformOrigin: "50% 100%",
        },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#process",
            start: "top 94%",
            end: "bottom 94%",
            scrub: 0.6,
          },
        }
      );
    });
  });

  ScrollTrigger.refresh();

  return () => {
    ctx.revert();
  };
}
