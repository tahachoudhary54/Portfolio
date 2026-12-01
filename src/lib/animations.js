"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initPortfolioMotion() {
  if (typeof window === "undefined") return () => {};

  gsap.config({ force3D: true });
  ScrollTrigger.config({
    limitCallbacks: true,
    ignoreMobileResize: true,
  });

  const ctx = gsap.context(() => {
    gsap.utils.toArray(".reveal-block").forEach((el) => {
      gsap.from(el, {
        y: 14,
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
      });
    });

    gsap.utils.toArray(".project-card").forEach((card) => {
      gsap.from(card, {
        y: 16,
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: card,
          start: "top 92%",
          once: true,
        },
      });
    });

    gsap.from(".skill-category", {
      y: 14,
      opacity: 0,
      duration: 0.35,
      stagger: 0.05,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "#skills",
        start: "top 90%",
        once: true,
      },
    });

    gsap.utils.toArray(".achievement-item").forEach((item) => {
      gsap.from(item, {
        y: 12,
        opacity: 0,
        duration: 0.35,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: item,
          start: "top 94%",
          once: true,
        },
      });
    });

    gsap.from(".process-step", {
      y: 14,
      opacity: 0,
      duration: 0.35,
      stagger: 0.05,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "#process",
        start: "top 90%",
        once: true,
      },
    });
  });

  ScrollTrigger.refresh();

  return () => {
    ctx.revert();
  };
}
