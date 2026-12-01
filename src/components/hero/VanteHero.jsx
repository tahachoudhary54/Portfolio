"use client";

import { useEffect, useRef, useState } from "react";
import { VideoRibbon } from "./VideoRibbon";
import { HeroContent } from "./HeroContent";

export function VanteHero() {
  const trackRef = useRef(null);
  const progressRef = useRef(0);
  const [isStageVisible, setIsStageVisible] = useState(true);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStageVisible(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    observer.observe(track);

    const updateTargetProgress = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const raw = -rect.top / scrollable;
      progressRef.current = Math.max(0, Math.min(1, raw));
    };

    updateTargetProgress();
    window.addEventListener("scroll", updateTargetProgress, { passive: true });
    window.addEventListener("resize", updateTargetProgress, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateTargetProgress);
      window.removeEventListener("resize", updateTargetProgress);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      id="hero"
      aria-label="Craft in Motion 3D Hero"
      className="relative w-full h-[350vh] bg-[#0a0a0b]"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#0a0a0b]">
        <VideoRibbon
          progressRef={progressRef}
          isStageVisible={isStageVisible}
        />
        <HeroContent
          progressRef={progressRef}
          isStageVisible={isStageVisible}
        />
      </div>
    </section>
  );
}
