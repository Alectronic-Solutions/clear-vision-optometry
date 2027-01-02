"use client";

import { useCallback, useEffect, useRef } from "react";
import { SceneFrames, type SceneHandle } from "./SceneFrames";
import places from "./eye-labels.json";
import { useScrollVar } from "@/lib/useScrollVar";
import css from "./EyeLayers.module.css";

export type EyePart = "tears" | "cornea" | "iris" | "lens" | "retina" | "nerve";

const PARTS: { id: EyePart; name: string; note: string }[] = [
  { id: "tears", name: "Tear film", note: "A thin layer that keeps the surface smooth and comfortable." },
  { id: "cornea", name: "Cornea", note: "The clear front window. Contact lenses rest here." },
  { id: "iris", name: "Iris and pupil", note: "Opens and closes to control the light coming in." },
  { id: "lens", name: "Lens", note: "Changes shape to focus near and far." },
  { id: "retina", name: "Retina", note: "The light-sensitive layer at the back." },
  { id: "nerve", name: "Optic nerve", note: "Carries the picture to your brain." },
];

const LAST = 15;

/** The eye pulled apart front to back, one rendered picture per step (public/scenes/eye). The parts this visit looks at are named. */
export default function EyeLayers({ focus, title }: { focus: EyePart[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const frames = useRef<SceneHandle>(null);
  const onProgress = useCallback((p: number) => frames.current?.to(p * LAST), []);
  useScrollVar(track, scene, "passing", onProgress);
  // Without motion the eye is simply shown open.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) frames.current?.to(LAST, true);
  }, []);
  return (
    <div ref={track} className={css.wrap}>
      <div ref={scene} className={css.view} aria-hidden="true">
        <SceneFrames handle={frames} dir="eye" count={LAST + 1} phoneStep={1} width={900} height={580} />
        {PARTS.map((p, i) =>
          focus.includes(p.id) ? (
            <span key={p.id} className={css.tag} data-high={i % 2 === 0 || undefined} style={{ left: `${places[i][0] * 100}%`, top: `${places[i][1] * 100}%` }}>{p.name}</span>
          ) : null
        )}
      </div>
      <div>
        <h2 className="font-display text-3xl font-normal text-cv-ink mb-5">{title}</h2>
        <ul className={css.list}>
          {PARTS.filter((p) => focus.includes(p.id)).map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> {p.note}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-cv-ink-muted">Model not to scale. Front of the eye is on the left.</p>
      </div>
    </div>
  );
}
