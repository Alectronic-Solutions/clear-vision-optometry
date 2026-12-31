"use client";

import { useEffect, type RefObject } from "react";

/**
 * Writes scroll progress (0 to 1) to a CSS variable `--p` on `scene` while
 * `track` passes the screen. The CSS does the rest with transforms and opacity.
 * With reduced motion the variable is never touched, so the stylesheet's
 * finished state stays on screen.
 */
export function useScrollVar(
  track: RefObject<HTMLElement | null>,
  scene: RefObject<HTMLElement | null>,
  mode: "pinned" | "passing",
  onProgress?: (p: number) => void
) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const t = track.current;
      const s = scene.current;
      if (!t || !s) return;
      const r = t.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        mode === "pinned" ? (64 - r.top) / Math.max(1, r.height - s.offsetHeight) : (vh * 0.9 - r.top) / (vh * 0.75);
      const p = Math.round(Math.min(1, Math.max(0, raw)) * 1000) / 1000;
      if (p === last) return;
      last = p;
      s.style.setProperty("--p", String(p));
      onProgress?.(p);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, [track, scene, mode, onProgress]);
}
