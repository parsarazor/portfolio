"use client";

import { useEffect, useRef } from "react";

const PALETTE = ["#2370E8", "#D873B3", "#2BA676", "#A98BF7", "#FF5A5A", "#22C98A"];
const CELL = 16;
const MAX_CELLS = 14;
const LIFE_MS = 420;

type TrailCell = {
  gx: number;
  gy: number;
  color: string;
  born: number;
};

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let cells: TrailCell[] = [];
    let colorIdx = 0;
    let raf = 0;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (now: number) => {
      cells = cells.filter((c) => now - c.born < LIFE_MS);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const c of cells) {
        const age = now - c.born;
        let size: number;
        let offset: number;
        if (age < 140) {
          size = 16;
          offset = 0;
        } else if (age < 280) {
          size = 8;
          offset = 4;
        } else {
          size = 4;
          offset = 6;
        }
        ctx.fillStyle = c.color;
        ctx.fillRect(c.gx * CELL + offset, c.gy * CELL + offset, size, size);
      }
      if (cells.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    const onMove = (e: PointerEvent) => {
      const gx = Math.floor(e.clientX / CELL);
      const gy = Math.floor(e.clientY / CELL);
      const last = cells[cells.length - 1];
      if (last && last.gx === gx && last.gy === gy) return;
      cells.push({ gx, gy, color: PALETTE[colorIdx % PALETTE.length], born: performance.now() });
      colorIdx += 1;
      if (cells.length > MAX_CELLS) cells.shift();
      if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 h-full w-full print:hidden"
    />
  );
}
