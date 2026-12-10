"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type SectionInfo = {
  top: number;
  height: number;
  label: string;
  el?: HTMLElement;
};

const DASH_HEIGHT = 2.5;
const GAP_PX = 8;
const MIN_WIDTH = 5;
const MAX_WIDTH = 28;

export function ScrollIndicator() {
  const [sections, setSections] = useState<SectionInfo[]>([]);
  const [trackHeight, setTrackHeight] = useState(0);
  const [active, setActive] = useState(0);
  const sectionsRef = useRef<SectionInfo[]>([]);
  const elementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    sectionsRef.current = sections;
  }, [sections]);

  const measure = useCallback(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const docHeight = document.documentElement.scrollHeight;
    const viewport = window.innerHeight;
    if (docHeight <= viewport) {
      setSections([]);
      return;
    }
    const elements = Array.from(main.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    const infos: SectionInfo[] = elements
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
      .map((s, i) => ({ ...s, el: elements[i] }))
      .filter((s) => s.height > 0);
    elementsRef.current = infos.map((s) => s.el!);
    setTrackHeight(infos.length * DASH_HEIGHT + GAP_PX * (infos.length - 1));
    setSections(infos);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(measure);
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    window.addEventListener("load", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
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
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) {
        idx = infos.length - 1;
      }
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
    const target = elementsRef.current[index];
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }, []);

  if (!sections.length) return null;

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-[7px] top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end print:hidden lg:flex"
      style={{ height: trackHeight, gap: GAP_PX }}
    >
      {sections.map((s, i) => {
        const maxSection = Math.max(...sections.map((x) => x.height));
        const width = MIN_WIDTH + (s.height / maxSection) * (MAX_WIDTH - MIN_WIDTH);
        return (
          <button
            key={`${s.label}-${i}`}
            type="button"
            title={s.label}
            aria-label={`Scroll to ${s.label}`}
            aria-current={i === active}
            onClick={() => jump(i)}
            className="group flex cursor-pointer items-center justify-end"
            style={{ height: DASH_HEIGHT + 6, marginBlock: -3 }}
          >
            <span
              className="rounded-full transition-all duration-150 group-hover:opacity-100"
              style={{
                height: DASH_HEIGHT,
                width,
                background:
                  i === active ? "rgba(227, 218, 201, 0.95)" : "rgba(255, 255, 255, 0.14)",
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
