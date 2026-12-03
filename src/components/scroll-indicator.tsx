"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type SectionInfo = {
  top: number;
  height: number;
  label: string;
};

const MAX_TRACK_VH = 0.62;
const MIN_SEGMENT_PX = 5;
const GAP_PX = 7;

export function ScrollIndicator() {
  const [sections, setSections] = useState<SectionInfo[]>([]);
  const [trackHeight, setTrackHeight] = useState(0);
  const [active, setActive] = useState(0);
  const sectionsRef = useRef<SectionInfo[]>([]);
  sectionsRef.current = sections;

  const measure = useCallback(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const docHeight = document.documentElement.scrollHeight;
    const viewport = window.innerHeight;
    if (docHeight <= viewport) {
      setSections([]);
      return;
    }
    const infos: SectionInfo[] = Array.from(main.children)
      .filter((el): el is HTMLElement => el instanceof HTMLElement)
      .map((el) => {
        // offsetTop/offsetHeight ignore the entrance-animation transforms
        let top = 0;
        let node: HTMLElement | null = el;
        while (node) {
          top += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        let label = el.querySelector("h1, h2")?.textContent?.trim() ?? "";
        if (el.tagName === "HEADER" || (!label && el.querySelector("header"))) label = "Top";
        if (el.tagName === "FOOTER") label = "Links";
        return { top, height: el.offsetHeight, label };
      })
      .filter((s) => s.height > 0);
    const trackMax = viewport * MAX_TRACK_VH;
    const scale = (trackMax - GAP_PX * (infos.length - 1)) / docHeight;
    setTrackHeight(
      infos.reduce((acc, s) => acc + Math.max(MIN_SEGMENT_PX, s.height * scale), 0) +
        GAP_PX * (infos.length - 1),
    );
    setSections(
      infos.map((s) => ({ ...s, height: Math.max(MIN_SEGMENT_PX, s.height * scale) })),
    );
  }, []);

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    window.addEventListener("load", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", measure);
      observer.disconnect();
    };
  }, [measure]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const infos = sectionsRef.current;
      if (!infos.length) return;
      const pos = window.scrollY + window.innerHeight * 0.35;
      let idx = 0;
      infos.forEach((s, i) => {
        if (pos >= s.top) idx = i;
      });
      setActive(idx);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const jump = useCallback((index: number) => {
    const s = sectionsRef.current[index];
    if (!s) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(0, s.top - 20), behavior: reduced ? "auto" : "smooth" });
  }, []);

  if (!sections.length) return null;

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-[7px] top-1/2 z-40 hidden -translate-y-1/2 flex-col print:hidden sm:flex"
      style={{ height: trackHeight, gap: GAP_PX }}
    >
      {sections.map((s, i) => (
        <button
          key={`${s.label}-${i}`}
          type="button"
          title={s.label}
          aria-label={`Scroll to ${s.label}`}
          aria-current={i === active}
          onClick={() => jump(i)}
          className="group flex cursor-pointer items-center"
          style={{ height: s.height }}
        >
          <span
            className="w-[13px] rounded-full transition-all duration-150 group-hover:w-[17px]"
            style={{
              height: Math.max(3, s.height),
              background:
                i === active ? "rgba(227, 218, 201, 0.9)" : "rgba(255, 255, 255, 0.12)",
              width: i === active ? 17 : undefined,
            }}
          />
        </button>
      ))}
    </nav>
  );
}
