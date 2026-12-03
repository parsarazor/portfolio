"use client";

import { useEffect, useState } from "react";

const MIN_SEGMENTS = 5;
const MAX_SEGMENTS = 16;
const SEGMENTS_PER_VIEWPORT = 3;

export function ScrollIndicator() {
  const [active, setActive] = useState(0);
  const [segments, setSegments] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setSegments(0);
        return;
      }
      const pages = document.documentElement.scrollHeight / window.innerHeight;
      const count = Math.min(MAX_SEGMENTS, Math.max(MIN_SEGMENTS, Math.round(pages * SEGMENTS_PER_VIEWPORT)));
      setSegments(count);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      setActive(Math.round(progress * (count - 1)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (!segments) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed right-[7px] top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-[7px] print:hidden sm:flex"
    >
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          className="h-[3px] w-[13px] rounded-full transition-colors duration-150"
          style={{
            background: i === active ? "rgba(227, 218, 201, 0.9)" : "rgba(255, 255, 255, 0.12)",
          }}
        />
      ))}
    </div>
  );
}
